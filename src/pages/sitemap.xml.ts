import type { APIRoute } from "astro";
import { projects } from "../data/projects";
export const GET: APIRoute = ({ site }) => {
  const routes = ["/", ...projects.map((p) => `/work/${p.slug}/`)];
  const escape = (text: string) =>
    text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  const urls = site
    ? routes
        .map(
          (route) =>
            `<url><loc>${escape(new URL(route, site).href)}</loc></url>`,
        )
        .join("")
    : "";
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
