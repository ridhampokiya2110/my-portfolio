/**
 * The site's own pages beyond the home page: their addresses, titles and the
 * small helpers every page shares (metadata, breadcrumbs). The sitemap is
 * built from PAGE_PATHS, so a page added here is listed there too.
 */
import type { Metadata } from "next";
import { ISSUERS } from "./certificates";
import { PRODUCTS, SERVICES } from "./content";
import { projects } from "./data";
import { selectedWorkData } from "../data/work";
import { SITE_URL } from "./site";

/** "Ember & Bean Café" -> "ember-bean-cafe" */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const PROJECTS = projects.map((p) => ({ ...p, slug: slugify(p.title) }));
export type Project = (typeof PROJECTS)[number];

export const SERVICE_PAGES = SERVICES.map((s) => ({ ...s, slug: slugify(s.title) }));

/** Issuers with enough certificates to merit their own page. */
export const ISSUER_PAGES = ISSUERS.filter((i) => i.certificates.length >= 4).map((i) => ({
  ...i,
  slug: i.name === "Amazon Web Services" ? "aws" : slugify(i.name),
}));

export const BOOK_SLUG = "millionaires-mindset";

/** Every page of the site, home first. */
export const PAGE_PATHS: string[] = [
  "/",
  "/about",
  "/services",
  ...SERVICE_PAGES.map((s) => `/services/${s.slug}`),
  "/projects",
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
  "/products",
  ...PRODUCTS.map((p) => `/products/${p.id}`),
  "/case-studies",
  ...selectedWorkData.map((c) => `/case-studies/${c.id}`),
  "/approach",
  "/experience",
  "/skills",
  "/certificates",
  ...ISSUER_PAGES.map((i) => `/certificates/${i.slug}`),
  "/writing",
  `/books/${BOOK_SLUG}`,
  "/contact",
];

const OG_IMAGE = "/images/ridham-pokiya-og.jpg";

/** Title, description, canonical address and social cards for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Ridham Pokiya",
      locale: "en_IN",
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

/** BreadcrumbList markup: Home, then each step to this page. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: `${SITE_URL}${step.path === "/" ? "" : step.path}`,
    })),
  };
}

/** "https://www.example.com/x" -> "example.com" */
export function hostOf(link: string): string {
  try {
    return new URL(link).host.replace(/^www\./, "");
  } catch {
    return link;
  }
}
