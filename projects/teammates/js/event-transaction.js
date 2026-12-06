import { fail, isRecord } from './validation.js';

// get() alone does not guarantee that the transaction's internal cache is populated.
// A null input must participate in the compare-and-set protocol, not abort it.
// Never seed the transaction from the earlier read: that could resurrect a deleted event
// or overwrite concurrent changes. A null -> null attempt cannot create any data.
export async function transactExisting({read, transaction, checkSession, mutate}) {
  await checkSession();
  const initial = await read();
  await checkSession();
  if (!initial.exists()) fail('El evento ya no está disponible.');
  let error = null, changedExisting = false, missing = false;
  let result;
  try {
    result = await transaction(data => {
      error = null;
      changedExisting = false;
      missing = data === null;
      if (missing) return null;
      try {
        if (!isRecord(data)) fail('Los datos del evento no están disponibles.');
        const next = mutate(data);
        changedExisting = next !== undefined;
        return next;
      } catch (e) {
        error = e;
        return undefined;
      }
    });
  } catch (e) {
    // Existing rules may deny even a null -> null no-op when the event was
    // deleted concurrently. Verify absence without disguising other denials.
    if (missing && /permission.denied|permission_denied/i.test(String(e?.code||'')+' '+String(e?.message||''))) {
      await checkSession();
      let latest;
      try { latest = await read(); } catch { throw e; }
      if (!latest.exists()) fail('El evento ya no está disponible.');
    }
    throw e;
  }
  if (error) throw error;
  if (missing && result.committed && !changedExisting) fail('El evento ya no está disponible.');
  if (!result.committed || !changedExisting) fail('No se pudo completar la operación. Verificá el estado del evento.');
  return result.snapshot.val();
}
