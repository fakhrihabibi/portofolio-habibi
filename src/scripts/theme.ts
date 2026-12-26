const THEME_STORAGE_KEY = "portfolio-theme";
const LEGACY_THEME_STORAGE_KEY = "proto-theme";

function readKey(key: string): "light" | "dark" | null {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function readSavedTheme(): "light" | "dark" | null {
  return readKey(THEME_STORAGE_KEY) ?? readKey(LEGACY_THEME_STORAGE_KEY);
}

function writeSavedTheme(value: "light" | "dark"): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, value);
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

export function initThemeControl(root: HTMLElement): void {
  const saved = readSavedTheme();
  if (saved) {
    root.setAttribute("data-theme", saved);
  }

  const themeButtons =
    document.querySelectorAll<HTMLButtonElement>("[data-set-theme]");

  const syncThemeButtons = (theme: string): void => {
    themeButtons.forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        btn.dataset.setTheme === theme ? "true" : "false",
      );
    });
  };

  syncThemeButtons(root.getAttribute("data-theme") || "light");

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.setTheme === "dark" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      writeSavedTheme(next);
      syncThemeButtons(next);
    });
  });
}
