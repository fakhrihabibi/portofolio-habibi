export function initMobileNavigation(): void {
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!menuBtn || !mobileNav) return;

  mobileNav.hidden = true;
  menuBtn.setAttribute("aria-expanded", "false");
  document.documentElement.dataset.navReady = "true";

  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
    mobileNav.hidden = open;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  });
}
