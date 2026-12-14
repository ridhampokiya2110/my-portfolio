import type { MetadataRoute } from "next";
import { LAST_MODIFIED, PHOTOS, SITE_URL } from "./lib/site";

/**
 * Real pages only. Search engines drop everything after "#", and a sitemap may
 * not list other domains, so neither belongs here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const images = PHOTOS.map((p) => `${SITE_URL}${p.src}`);
  return [
    { url: SITE_URL, lastModified: LAST_MODIFIED, images },
    { url: `${SITE_URL}/about`, lastModified: LAST_MODIFIED, images },
    { url: `${SITE_URL}/services`, lastModified: LAST_MODIFIED },
  ];
}
