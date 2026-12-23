import info from "@/data/info.json";

export const dynamic = "force-static";

const { pages, links } = info;

// trailingSlash is enabled in next.config.mjs, so match the canonical URLs
const withSlash = (href) => (href.endsWith("/") ? href : `${href}/`);

// "8 May 2026" -> "2026-05-08" (parsed as UTC so the day never shifts)
const toISODate = (date) => new Date(`${date} UTC`).toISOString().slice(0, 10);

// lastmod comes from each page's "updated" field in info.json. Bump it by hand
// when a page's content changes; a page without one gets no lastmod.
export default function sitemap() {
  return pages
    .flatMap((page) => [page, ...(page.subpages ?? [])])
    .map((page) => ({
      url: new URL(withSlash(page.href), links.site).toString(),
      ...(page.updated && { lastModified: toISODate(page.updated) }),
    }));
}
