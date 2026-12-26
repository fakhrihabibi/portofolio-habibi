import { expect, test } from "@playwright/test";

const origin = "http://127.0.0.1:4328";

test("enforced vercel.json CSP and security headers across all 5 routes", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await ctx.newPage();
  const consoleErrors: string[] = [];
  const externalRequests: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("request", (req) => {
    const url = req.url();
    if (!url.startsWith(origin) && !url.startsWith("data:")) {
      externalRequests.push(url);
    }
  });
  await page.addInitScript(() => {
    (window as unknown as { __csp: string[] }).__csp = [];
    document.addEventListener("securitypolicyviolation", (e) => {
      (window as unknown as { __csp: string[] }).__csp.push(
        `${e.violatedDirective}: ${e.blockedURI}`,
      );
    });
  });

  for (const route of [
    "/",
    "/about",
    "/projects",
    "/projects/sipintar",
    "/projects/panjir",
  ]) {
    const resp = await page.goto(`${origin}${route}`, {
      waitUntil: "networkidle",
    });
    expect(resp?.status(), route).toBe(200);
    const hdrs = resp?.headers() ?? {};
    expect(hdrs["content-security-policy"]).toContain("style-src-attr 'none'");
    expect(hdrs["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(hdrs["x-content-type-options"]).toBe("nosniff");
    expect(hdrs["x-frame-options"]).toBe("DENY");
    expect(hdrs["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(hdrs["permissions-policy"]).toContain("camera=()");

    await page.click('[data-set-theme="dark"]');
    await page.click('[data-set-theme="light"]');
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const violations = await page.evaluate(
      () => (window as unknown as { __csp: string[] }).__csp,
    );
    expect(violations, route).toEqual([]);
  }

  expect(consoleErrors).toEqual([]);
  expect(externalRequests).toEqual([]);
  await ctx.close();
});
