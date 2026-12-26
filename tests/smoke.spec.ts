import { expect, test } from "@playwright/test";
import {
  getCredentialStatus,
  getCurrentYearMonthJakarta,
} from "../src/lib/credentials";

const prodRoutes = [
  "/",
  "/about",
  "/projects",
  "/projects/sipintar",
  "/projects/panjir",
];

test("production routes: 60-cell responsive matrix across 5 routes, 6 widths, and 2 themes", async ({
  browser,
}) => {
  const widths = [360, 390, 768, 1024, 1440, 1920];
  for (const route of prodRoutes) {
    for (const theme of ["light", "dark"]) {
      for (const width of widths) {
        const ctx = await browser.newContext({
          viewport: { width, height: 900 },
        });
        const page = await ctx.newPage();
        const errors: string[] = [];
        const externalFontReqs: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        page.on("console", (m) => {
          if (m.type() === "error") errors.push(m.text());
        });
        page.on("request", (req) => {
          if (
            req.url().includes("fonts.googleapis") ||
            req.url().includes("fonts.gstatic")
          ) {
            externalFontReqs.push(req.url());
          }
        });

        const resp = await page.goto(`http://127.0.0.1:4321${route}`, {
          waitUntil: "load",
        });
        expect(resp?.status(), `${route} HTTP status`).toBe(200);
        if (theme === "dark") {
          await page.click('[data-set-theme="dark"]');
        }

        const metrics = await page.evaluate(async () => {
          await document.fonts.ready;
          const imgs = Array.from(document.querySelectorAll("img"));
          return {
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            broken: imgs.filter(
              (i) =>
                i.loading !== "lazy" && (!i.complete || i.naturalWidth === 0),
            ).length,
            hasTitle: document.title.trim().length > 0,
            hasCanonical: !!document.querySelector('link[rel="canonical"]'),
            loadedFonts: Array.from(document.fonts)
              .filter((f) => f.status === "loaded")
              .map((f) => f.family),
          };
        });

        expect(metrics.overflow, `${route} ${theme} ${width}px`).toBe(false);
        expect(metrics.broken, `${route} ${theme} ${width}px`).toBe(0);
        expect(metrics.hasTitle).toBe(true);
        expect(metrics.hasCanonical).toBe(true);
        expect(externalFontReqs).toEqual([]);
        expect(metrics.loadedFonts.some((f) => f.includes("Syne"))).toBe(true);
        expect(
          metrics.loadedFonts.some((f) => f.includes("Plus Jakarta Sans")),
        ).toBe(true);
        expect(errors).toEqual([]);
        await ctx.close();
      }
    }
  }
});

test("production resume PDF, visible-by-default projects, mobile menu keyboard Escape, and reduced motion", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  const pdfResp = await page.request.get(
    "http://127.0.0.1:4321/resume/Fakhri_Muhammad_Habibi_Resume.pdf",
  );
  expect(pdfResp.status()).toBe(200);

  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  await expect(page.locator(".showcase-item")).toHaveCount(2);
  await expect(
    page.locator('.showcase-item a[href="/projects/sipintar"]'),
  ).toBeVisible();
  await expect(
    page.locator('.showcase-item a[href="/projects/panjir"]'),
  ).toBeVisible();

  const menuBtn = page.locator("#menu-toggle");
  await menuBtn.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#mobile-nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-nav")).toBeHidden();

  const transition = await page.evaluate(
    () => getComputedStyle(document.body).transitionDuration,
  );
  expect(transition).toBe("1e-05s");
  await ctx.close();
});

test("production no-JS keeps mobile nav, experience, and both projects visible", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 360, height: 800 },
    javaScriptEnabled: false,
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#mobile-nav a").first()).toBeVisible();
  await expect(page.locator(".exp-row").first()).toBeVisible();
  await expect(page.locator(".showcase-item")).toHaveCount(2);
  await expect(page.locator(".showcase-item").nth(1)).toBeVisible();
  await ctx.close();
});

test("production theme persistence, case-study cross-nav, and zero obsolete placeholders", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  await page.click('[data-set-theme="dark"]');
  await page.reload({ waitUntil: "load" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.goto("http://127.0.0.1:4321/projects/sipintar", {
    waitUntil: "load",
  });
  await expect(page.locator(".story-rail .rail-link")).toHaveCount(3);
  await expect(page.locator('img[src*="placeholders"]')).toHaveCount(0);
  await page.click('.case-next a[href="/projects/panjir"]');
  await expect(page).toHaveURL(/\/projects\/panjir\/?$/);
  await expect(page.locator('img[src*="placeholders"]')).toHaveCount(0);
  await ctx.close();
});

test("production LinkedIn experience/organization separation, org grouping, and certification rules", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });

  // 1. Professional vs Organizational separation
  const expText = await page.locator("#experience").innerText();
  const orgText = await page.locator("#organizations").innerText();
  expect(expText).toContain("Operating Systems Laboratory Assistant");
  expect(expText).toContain("INTERPOL");
  expect(expText).toContain("Information Systems Security Laboratory (SISJAR)");
  expect(expText).toContain("Diskominfo Kota Depok");
  expect(expText).not.toContain("GENESIS 2025");

  expect(orgText).toContain("Laboratory Staff – Training and Public Lectures");
  expect(orgText).toContain("Leader Event Planner – GENESIS 2025");
  expect(orgText).toContain("Nihon no Matsuri EO");
  expect(orgText).not.toContain("INTERPOL");

  // 2. Nihon no Matsuri EO grouped once with 2 distinct roles
  await expect(
    page.locator("#organizations .exp-group__org", {
      hasText: "Nihon no Matsuri EO",
    }),
  ).toHaveCount(1);
  await expect(page.locator("#organizations .exp-group__role")).toHaveCount(2);

  // 3. Certifications: Coursera & unverified drafts excluded; SAP classified as Training Certificate
  const certText = await page.locator("#certifications").innerText();
  expect(certText.toLowerCase()).not.toContain("coursera");
  expect(certText).not.toContain("Linux Essentials Certification");
  expect(certText).not.toContain("Java Foundations Certified Junior Associate");
  expect(certText).not.toContain("Belajar Dasar-Dasar DevOps");
  expect(certText).toContain("Training Certificate");
  expect(certText).toContain("Professional Certification");
  expect(certText).not.toContain("No Expiry Recorded");

  await ctx.close();
});

test("Phase 08D.1: active nav & chapter rail reset at top, and mobile primary touch targets >= 44px", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  await expect(
    page.locator('[data-nav-section="certifications"]'),
  ).not.toHaveAttribute("data-nav-active", "true");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(
    page.locator('[data-nav-section="certifications"]'),
  ).toHaveAttribute("data-nav-active", "true");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(
    page.locator('[data-nav-section="certifications"]'),
  ).toHaveAttribute("data-nav-active", "false");

  await page.goto("http://127.0.0.1:4321/projects/sipintar", {
    waitUntil: "load",
  });
  await expect(page.locator('.rail-link[href="#overview"]')).toHaveAttribute(
    "aria-current",
    "true",
  );
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('.rail-link[href="#narrative"]')).toHaveAttribute(
    "aria-current",
    "true",
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('.rail-link[href="#overview"]')).toHaveAttribute(
    "aria-current",
    "true",
  );
  await ctx.close();

  const mCtx = await browser.newContext({
    viewport: { width: 360, height: 800 },
  });
  const mPage = await mCtx.newPage();
  await mPage.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  const under44 = await mPage.evaluate(() =>
    Array.from(
      document.querySelectorAll(
        "header a, header button, .hero-actions a, .cta-row a",
      ),
    )
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.height < 44;
      })
      .map((el) => (el.textContent || "").trim()),
  );
  expect(under44).toEqual([]);
  await mCtx.close();
});

test("Phase 10: 320px reflow, 200% text resize, heading hierarchy, favicon, and hero fetchpriority", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 320, height: 640 },
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    ),
  ).toBe(false);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "32px";
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    ),
  ).toBe(false);
  await expect(
    page.locator('link[rel="icon"][href="/favicon.svg"]'),
  ).toHaveCount(1);
  await expect(page.locator(".portrait-figure img")).toHaveAttribute(
    "fetchpriority",
    "high",
  );

  for (const r of [
    "/",
    "/about",
    "/projects",
    "/projects/sipintar",
    "/projects/panjir",
  ]) {
    await page.goto(`http://127.0.0.1:4321${r}`, { waitUntil: "load" });
    const skip = await page.evaluate(() => {
      const hs = Array.from(document.querySelectorAll("h1,h2,h3,h4")).map((h) =>
        Number(h.tagName[1]),
      );
      for (let i = 1; i < hs.length; i++) {
        if (hs[i] - hs[i - 1] > 1) return true;
      }
      return false;
    });
    expect(skip, `${r} heading hierarchy`).toBe(false);
  }
  await ctx.close();
});

test("Phase 11B: theme storage migration (proto-theme -> portfolio-theme) and credential status rules", async ({
  browser,
}) => {
  // 1. Credential status boundary & timezone format checks (P2-03)
  expect(getCurrentYearMonthJakarta(new Date("2026-12-31T20:00:00Z"))).toBe(
    "2027-01",
  );
  expect(getCredentialStatus("2030-10", "2026-12")).toEqual({
    label: "Active",
    state: "active",
  });
  expect(getCredentialStatus("2026-04", "2026-12")).toEqual({
    label: "Expired",
    state: "expired",
  });
  expect(getCredentialStatus("2026-12", "2026-12")).toEqual({
    label: "Active",
    state: "active",
  });
  expect(getCredentialStatus("2025", "2026-01")).toEqual({
    label: "Expired",
    state: "expired",
  });
  expect(getCredentialStatus(null, "2026-12")).toEqual({
    label: "No Expiry Recorded",
    state: "recorded",
  });

  // 2. Legacy proto-theme fallback and portfolio-theme persistence (P2-02)
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    if (!localStorage.getItem("portfolio-theme")) {
      localStorage.setItem("proto-theme", "dark");
    }
  });
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.click('[data-set-theme="light"]');
  expect(
    await page.evaluate(() => localStorage.getItem("portfolio-theme")),
  ).toBe("light");
  await page.reload({ waitUntil: "load" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await ctx.close();
});

test("Phase 12D.3-12D.5: absolute canonical, og:url, sitemap.xml, and robots.txt", async ({
  request,
  page,
}) => {
  const origin = "https://portofolio-habibi23.vercel.app";
  const expectedRoutes = [
    "/",
    "/about",
    "/projects",
    "/projects/sipintar",
    "/projects/panjir",
  ];

  const titles = new Set<string>();
  for (const route of expectedRoutes) {
    await page.goto(`http://127.0.0.1:4321${route}`, { waitUntil: "load" });
    const title = await page.title();
    expect(title.length).toBeGreaterThan(10);
    titles.add(title);

    const expectedCanonical = `${origin}${route}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      expectedCanonical,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      expectedCanonical,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  }
  expect(titles.size).toBe(5);

  const sitemapRes = await request.get("http://127.0.0.1:4321/sitemap.xml");
  expect(sitemapRes.status()).toBe(200);
  const sitemapXml = await sitemapRes.text();
  expect(sitemapXml).toContain("<urlset");
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  expect(locs).toEqual(expectedRoutes.map((route) => `${origin}${route}`));

  const robotsRes = await request.get("http://127.0.0.1:4321/robots.txt");
  expect(robotsRes.status()).toBe(200);
  const robotsTxt = await robotsRes.text();
  expect(robotsTxt).toContain("Allow: /");
  expect(robotsTxt).toContain(`Sitemap: ${origin}/sitemap.xml`);
});

test("Phase 13B: experience documentary photos, lightbox keyboard flow, and no-JS fallback", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await ctx.newPage();

  // Homepage: 3 compact thumbnails in experience, 0 in organizations
  await page.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  await expect(page.locator("#experience .exp-media--compact")).toHaveCount(3);
  await expect(page.locator("#organizations img")).toHaveCount(0);

  // About: 9 full documentary figures (3 professional + 6 organizational)
  await page.goto("http://127.0.0.1:4321/about", { waitUntil: "load" });
  await expect(page.locator(".exp-media--full")).toHaveCount(9);

  const firstTrigger = page.locator("a[data-lightbox-src]").first();
  const fullSrc = await firstTrigger.getAttribute("href");
  expect(fullSrc).toMatch(/\/_astro\/.*\.webp$/);
  const imgResp = await page.request.get(`http://127.0.0.1:4321${fullSrc}`);
  expect(imgResp.status()).toBe(200);

  await firstTrigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.locator("#media-lightbox");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(firstTrigger).toBeFocused();
  await ctx.close();

  // No-JS fallback: links remain present and directly point to WebP assets
  const noJsCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto("http://127.0.0.1:4321/about", { waitUntil: "load" });
  await expect(noJsPage.locator(".exp-media--full a")).toHaveCount(9);
  await noJsCtx.close();
});

test("Phase 13B.8: no-JS mobile nav has zero overlap, JS nav is overlay, and lightbox traps Tab & rejects unsafe URLs", async ({
  browser,
}) => {
  // 1. P2-01: No-JS mobile nav stays in normal flow without overlapping <h1>
  const noJsCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  const noJsGeo = await noJsPage.evaluate(() => {
    const nav = document.getElementById("mobile-nav")!;
    const h1 = document.querySelector("h1")!;
    return {
      position: getComputedStyle(nav).position,
      navBottom: nav.getBoundingClientRect().bottom,
      h1Top: h1.getBoundingClientRect().top,
    };
  });
  expect(noJsGeo.position).toBe("static");
  expect(noJsGeo.navBottom).toBeLessThanOrEqual(noJsGeo.h1Top);
  await noJsCtx.close();

  // 2. P2-01 + P3-02: JS overlay nav & hardened lightbox Tab/Shift+Tab trap + URL rejection
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4321/about", { waitUntil: "load" });
  const mainTopClosed = await page.evaluate(
    () => document.getElementById("main-content")!.getBoundingClientRect().top,
  );
  await page.click("#menu-toggle");
  const mainTopOpen = await page.evaluate(
    () => document.getElementById("main-content")!.getBoundingClientRect().top,
  );
  expect(mainTopOpen).toBe(mainTopClosed);
  await page.keyboard.press("Escape");

  const firstTrigger = page.locator("a[data-lightbox-src]").first();
  await firstTrigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#media-lightbox")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(
    await page.evaluate(
      () => document.activeElement?.id === "media-lightbox-close",
    ),
  ).toBe(true);
  await page.keyboard.press("Shift+Tab");
  expect(
    await page.evaluate(
      () => document.activeElement?.id === "media-lightbox-close",
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(firstTrigger).toBeFocused();

  // Reject unsafe/external URL in data-lightbox-src
  await page.evaluate(() => {
    const a = document.querySelector(
      "a[data-lightbox-src]",
    ) as HTMLAnchorElement;
    a.dataset.lightboxSrc = "https://evil.example/payload.webp";
    a.removeAttribute("target");
    a.href = "#blocked-test";
  });
  await firstTrigger.click();
  await expect(page.locator("#media-lightbox")).toBeHidden();
  await ctx.close();

  // 3. Phase 14G: Main JS init failure automatically reverts mobile nav to non-overlapping static flow
  const failCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const failPage = await failCtx.newPage();
  await failPage.addInitScript(() => {
    Object.defineProperty(document, "getElementById", {
      value: () => {
        throw new Error("Simulated main JS init failure");
      },
    });
  });
  await failPage.goto("http://127.0.0.1:4321/", { waitUntil: "load" });
  const failGeo = await failPage.evaluate(() => {
    const nav = document.querySelector("#mobile-nav")!;
    const h1 = document.querySelector("h1")!;
    return {
      hasJsClass: document.documentElement.classList.contains("js-enabled"),
      position: getComputedStyle(nav).position,
      navBottom: nav.getBoundingClientRect().bottom,
      h1Top: h1.getBoundingClientRect().top,
    };
  });
  expect(failGeo.hasJsClass).toBe(false);
  expect(failGeo.position).toBe("static");
  expect(failGeo.navBottom).toBeLessThanOrEqual(failGeo.h1Top);
  await failCtx.close();
});
