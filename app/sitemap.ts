import type { MetadataRoute } from "next";
import { PAGE_PATHS } from "./lib/pages";
import { LAST_MODIFIED, PHOTOS, SITE_URL } from "./lib/site";

/**
 * Real pages only. Search engines drop everything after "#", and a sitemap may
 * not list other domains, so neither belongs here. Photos are listed on the
 * pages that show them: home and about.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const images = PHOTOS.map((p) => `${SITE_URL}${p.src}`);
  return PAGE_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    ...(path === "/" || path === "/about" ? { images } : {}),
  }));
}
