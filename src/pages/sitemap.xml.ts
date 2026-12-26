import type { APIRoute } from "astro";
import { getPublishedProjects } from "../lib/portfolio";

const STATIC_PUBLISHED_PATHS = ["/", "/about", "/projects"];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ?? new URL("https://portofolio-habibi23.vercel.app");
  const publishedProjects = await getPublishedProjects();
  const routePaths = [
    ...STATIC_PUBLISHED_PATHS,
    ...publishedProjects.map((project) => `/projects/${project.data.slug}`),
  ];

  const urlsXml = routePaths
    .map((routePath) => {
      const absoluteUrl = new URL(routePath, baseUrl).toString();
      return `  <url>\n    <loc>${escapeXml(absoluteUrl)}</loc>\n  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
