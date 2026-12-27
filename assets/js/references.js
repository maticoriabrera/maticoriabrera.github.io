/**
 * Professional references catalogue and text-only modal viewer.
 * Localized content: assets/data/references.json.
 * Language selection and navigation are shared with the existing CV pages.
 */
(() => {
  "use strict";

  const container = document.getElementById("references-container");
  const dialog = document.getElementById("reference-dialog");
  const title = document.getElementById("reference-dialog-title");
  const body = document.getElementById("reference-dialog-body");
  const closeButton = document.getElementById("reference-dialog-close");
  let references = null;
  let loadError = false;
  let activeReference = null;
  let lastTrigger = null;
  let backdropPressed = false;

  const label = key => window.getText(key);
  const localize = reference => reference.locales[window.currentLanguage] || reference.locales.en;
  const typeLabel = reference => label(reference.type === "letter" ? "references_letter" : "references_testimonial");

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function renderCards() {
    if (!window.i18nData || (!references && !loadError)) return;

    document.title = label("references_page_title");
    container.replaceChildren();
    container.setAttribute("aria-busy", "false");

    if (loadError) {
      container.append(element("p", "item-p", label("references_error")));
      return;
    }

    for (const reference of references) {
      const content = localize(reference);
      const section = element("section", "block");
      const card = element("button", "card-main reference-card");
      card.type = "button";
      card.dataset.referenceId = reference.id;
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", `${label("references_read")}: ${reference.name} — ${typeLabel(reference)}`);

      const inner = element("span", "card-top reference-card__inner");
      const info = element("span", "reference-card__info");
      info.append(
        element("span", "reference-card__type", typeLabel(reference)),
        element("span", "item-h reference-card__name", reference.name),
        element("span", "item-meta reference-card__meta", `${content.role} · ${content.date}`),
        element("span", "item-p reference-card__excerpt", content.body[0]),
        element("span", "reference-card__read", label("references_read"))
      );
      const icon = element("span", "reference-card__icon");
      icon.setAttribute("aria-hidden", "true");
      icon.append(element("i", reference.type === "letter" ? "fa-regular fa-file-lines" : "fa-regular fa-comment-dots"));
      inner.append(info, icon);
      card.append(inner);
      card.addEventListener("click", () => openReference(reference, card));
      section.append(card);
      container.append(section);
    }
  }

  function addMetadata(list, key, value) {
    if (!value) return;
    const row = element("div", "reference-doc__meta-row");
    row.append(element("dt", "", label(key)), element("dd", "", value));
    list.append(row);
  }

  function renderDocument(reference) {
    const content = localize(reference);
    title.textContent = typeLabel(reference);
    const article = element("article", "reference-doc");
    article.lang = window.currentLanguage;
    article.append(element("h3", "reference-doc__name", `${reference.name} — ${content.role}`));
    if (content.context && content.context !== content.role) {
      article.append(element("p", "reference-doc__context", content.context));
    }

    const metadata = element("dl", "reference-doc__metadata");
    addMetadata(metadata, "references_referee", `${reference.name} (${content.role})`);
    addMetadata(metadata, `references_${reference.detailType}`, content.detail);
    addMetadata(metadata, "references_location", label("references_mendoza"));
    addMetadata(metadata, "references_contact", reference.email);
    article.append(metadata);

    article.append(element("p", "reference-doc__date", `${label("references_mendoza")} — ${content.date}`));
    const text = element("div", "reference-doc__text");
    if (content.salutation) text.append(element("p", "", content.salutation));
    for (const paragraph of content.body) text.append(element("p", "", paragraph));
    if (content.closing) text.append(element("p", "", content.closing));
    article.append(text);

    const signature = element("div", "reference-doc__signature");
    signature.append(
      element("strong", "", reference.name),
      element("span", "", reference.detailType === "business" ? `${content.role} · ${content.context}` : content.role),
      element("span", "", label("references_mendoza")),
      element("span", "reference-doc__email", reference.email)
    );
    article.append(signature);

    if (window.currentLanguage !== "es") {
      article.append(element("p", "reference-doc__translation", label("references_translation")));
    }
    body.replaceChildren(article);
  }

  function openReference(reference, trigger) {
    activeReference = reference;
    lastTrigger = trigger;
    renderDocument(reference);
    dialog.showModal();
    document.documentElement.classList.add("reference-dialog-open");
    body.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }

  closeButton.addEventListener("click", () => dialog.close());

  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
  }

  // Close on a deliberate backdrop click, not when a text selection starts inside.
  dialog.addEventListener("pointerdown", event => {
    backdropPressed = isBackdrop(event);
  });
  dialog.addEventListener("click", event => {
    if (backdropPressed && isBackdrop(event)) dialog.close();
    backdropPressed = false;
  });

  // Also runs when the native Escape key action closes the dialog.
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("reference-dialog-open");
    const trigger = lastTrigger?.isConnected ? lastTrigger :
      [...container.querySelectorAll("[data-reference-id]")].find(card => card.dataset.referenceId === activeReference?.id);
    trigger?.focus({ preventScroll: true });
    activeReference = null;
    lastTrigger = null;
  });

  document.addEventListener("languagechange", () => {
    document.title = label("references_page_title");
    renderCards();
    if (activeReference && dialog.open) renderDocument(activeReference);
  });

  async function loadReferences() {
    try {
      const response = await fetch("assets/data/references.json");
      if (!response.ok) throw new Error("Could not load references.json");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid references.json format");
      references = data;
    } catch (error) {
      console.error("Professional references could not be loaded:", error);
      loadError = true;
    }
    renderCards();
  }

  loadReferences();
})();
