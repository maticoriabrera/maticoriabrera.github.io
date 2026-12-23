/* Contacto del index: diálogo nativo y mejora progresiva sin dependencias. */
(function () {
  'use strict';
  const trigger = document.getElementById('contact-open');
  const fallback = document.getElementById('contact-fallback');
  const dialog = document.getElementById('contact-dialog');
  const closeButton = document.getElementById('contact-close');
  // Sin soporte del diálogo, sigue disponible el enlace directo de email.
  if (!trigger || !fallback || !dialog || !closeButton || typeof dialog.showModal !== 'function') return;

  const root = document.documentElement;
  let pressedBackdrop = false;
  function outside(event) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
           event.clientY < rect.top || event.clientY > rect.bottom;
  }

  trigger.addEventListener('click', () => {
    if (dialog.open) return;
    try {
      dialog.showModal();
    } catch {
      // Si el navegador no consigue abrirlo, recuperar el contacto directo.
      trigger.hidden = true;
      fallback.hidden = false;
      fallback.focus();
      return;
    }
    pressedBackdrop = false;
    root.classList.add('contact-modal-open');
    closeButton.focus({ preventScroll: true });
  });

  closeButton.addEventListener('click', () => dialog.close());

  // Cerrar por clic real en el fondo, no al pulsar el relleno interior ni
  // si un gesto empieza dentro de la ventana y termina fuera.
  dialog.addEventListener('pointerdown', event => { pressedBackdrop = outside(event); });
  dialog.addEventListener('pointercancel', () => { pressedBackdrop = false; });
  dialog.addEventListener('click', event => {
    if (pressedBackdrop && outside(event)) dialog.close();
    pressedBackdrop = false;
  });

  // Escape está implementado de forma nativa por <dialog>.
  // El evento close también cubre Escape y cualquier otro cierre nativo.
  dialog.addEventListener('close', () => {
    // Un cierre anterior puede llegar después de que se haya vuelto a abrir.
    if (dialog.open) return;
    pressedBackdrop = false;
    root.classList.remove('contact-modal-open');
    trigger.focus({ preventScroll: true });
  });

  // Solo mostrar el botón cuando los manejadores estén instalados.
  trigger.hidden = false;
  fallback.hidden = true;
})();
