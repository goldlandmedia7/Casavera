import type { APIRoute } from "astro";
import { SERVICES } from "../data/services";
import { SECTORS } from "../data/sectors";
import { PROJECTS } from "../data/projects";
import { ARTICLES } from "../data/journal";
import { SITE } from "../data/site";

export const GET: APIRoute = () => {
  const paths = [
    "/",
    "/work",
    ...PROJECTS.map((p) => `/work/${p.slug}`),
    "/services",
    ...SERVICES.map((s) => `/services/${s.slug}`),
    "/sectors",
    ...SECTORS.map((s) => `/sectors/${s.slug}`),
    "/studio",
    "/journal",
    ...ARTICLES.map((a) => `/journal/${a.slug}`),
    "/contact",
  ];

  const today = new Date().toISOString().split("T")[0];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths
      .map(
        (p) =>
          `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod><changefreq>${p === "/" ? "weekly" : "monthly"}</changefreq><priority>${p === "/" ? "1.0" : p.split("/").length === 2 ? "0.8" : "0.6"}</priority></url>`
      )
      .join("\n") +
    `\n</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
