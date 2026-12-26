function isSafeGeneratedAssetUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl, window.location.origin);
    if (
      parsed.origin !== window.location.origin ||
      !parsed.pathname.startsWith("/_astro/")
    ) {
      return null;
    }
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return null;
  }
}

export function initMediaLightbox(): void {
  const dialog = document.getElementById("media-lightbox");
  const stage = document.getElementById("media-lightbox-stage");
  const caption = document.getElementById("media-lightbox-caption");
  const closeBtn = document.getElementById("media-lightbox-close");
  if (
    !(dialog instanceof HTMLDialogElement) ||
    !(stage instanceof HTMLElement) ||
    !(caption instanceof HTMLElement) ||
    !(closeBtn instanceof HTMLButtonElement)
  ) {
    return;
  }

  let lastTrigger: HTMLElement | null = null;
  const triggers = document.querySelectorAll<HTMLAnchorElement>(
    "a[data-lightbox-src]",
  );

  for (const trigger of triggers) {
    trigger.addEventListener("click", (event) => {
      const safeSrc = isSafeGeneratedAssetUrl(
        trigger.dataset.lightboxSrc ?? "",
      );
      if (!safeSrc) return;
      event.preventDefault();
      lastTrigger = trigger;
      const img = document.createElement("img");
      img.className = "media-lightbox__img";
      img.src = safeSrc;
      img.alt = trigger.dataset.lightboxAlt ?? "";
      stage.replaceChildren(img);
      caption.textContent = trigger.dataset.lightboxCaption ?? "";
      dialog.showModal();
      closeBtn.focus();
    });
  }

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && dialog.open) {
      event.preventDefault();
      closeBtn.focus();
    }
  });

  closeBtn.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    stage.replaceChildren();
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });
}
