function trackScrollSections(
  items: { el: HTMLElement; trigger: HTMLElement; attr: string }[],
  topClearThreshold: number,
  fallbackFirstAtTop: boolean,
): void {
  if (items.length === 0) return;

  const update = (): void => {
    const hashId = window.location.hash.replace(/^#/, "");
    const y = window.scrollY;

    let activeEl: HTMLElement | null = null;

    if (y < topClearThreshold) {
      if (hashId) {
        activeEl = items.find((i) => i.el.id === hashId)?.el ?? null;
      }
      if (!activeEl && fallbackFirstAtTop) {
        activeEl = items[0].el;
      }
    } else {
      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        activeEl = items[items.length - 1].el;
      } else {
        for (const item of items) {
          if (item.el.getBoundingClientRect().top <= 180) {
            activeEl = item.el;
          }
        }
        if (!activeEl && fallbackFirstAtTop) {
          activeEl = items[0].el;
        }
      }
    }

    items.forEach((item) => {
      item.trigger.setAttribute(
        item.attr,
        activeEl === item.el ? "true" : "false",
      );
    });
  };

  let ticking = false;
  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", update);
}

export function initChapterRail(): void {
  const railLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".rail-link"),
  );
  const items = railLinks
    .map((trigger) => {
      const id = (trigger.getAttribute("href") || "").replace(/^#/, "");
      const el = id ? document.getElementById(id) : null;
      return el ? { el, trigger, attr: "aria-current" } : null;
    })
    .filter(
      (
        item,
      ): item is {
        el: HTMLElement;
        trigger: HTMLAnchorElement;
        attr: string;
      } => Boolean(item),
    );

  trackScrollSections(items, 120, true);
}

export function initActiveSectionNav(): void {
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-nav-section]"),
  );
  const items = navLinks
    .map((trigger) => {
      const id = trigger.dataset.navSection;
      const el = id ? document.getElementById(id) : null;
      return el ? { el, trigger, attr: "data-nav-active" } : null;
    })
    .filter(
      (
        item,
      ): item is {
        el: HTMLElement;
        trigger: HTMLAnchorElement;
        attr: string;
      } => Boolean(item),
    );

  trackScrollSections(items, 140, false);
}

export function initScrollReveals(): void {
  const revealTargets = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  if (revealTargets.length === 0) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => {
      el.dataset.reveal = "visible";
    });
    return;
  }

  const vh = window.innerHeight || 900;
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.reveal = "visible";
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px 80px 0px", threshold: 0.01 },
  );

  revealTargets.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) {
      el.dataset.reveal = "visible";
    } else {
      revealObserver.observe(el);
    }
  });
}
