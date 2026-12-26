import { initMobileNavigation } from "./navigation";
import {
  initActiveSectionNav,
  initChapterRail,
  initScrollReveals,
} from "./reveal";
import { initThemeControl } from "./theme";

function initPortfolioUI(): void {
  const root = document.documentElement;
  initThemeControl(root);
  initMobileNavigation();
  initActiveSectionNav();
  initChapterRail();
  initScrollReveals();

  // Enable JS-enhanced styling only after all handlers are initialized
  root.classList.add("js-enabled");
}

initPortfolioUI();
