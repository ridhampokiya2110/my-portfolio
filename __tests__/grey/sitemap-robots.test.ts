import { existsSync } from "fs";
import { join } from "path";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";
import { PHOTOS, SITE_URL } from "../../app/lib/site";

describe("Sitemap", () => {
  const entries = sitemap();

  it("lists the real pages, home first, each once", () => {
    const urls = entries.map((e) => e.url);
    expect(urls[0]).toBe(SITE_URL);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.length).toBeGreaterThanOrEqual(30);
    expect(urls.length).toBeLessThanOrEqual(35);
    ["/about", "/services", "/projects", "/certificates", "/contact", "/products/heeratrack"].forEach((p) =>
      expect(urls).toContain(`${SITE_URL}${p}`)
    );
  });

  it("only lists pages that exist in the app folder", () => {
    entries.slice(1).forEach((e) => {
      const parts = e.url.slice(SITE_URL.length).split("/").filter(Boolean);
      const fixed = join(process.cwd(), "app", ...parts, "page.tsx");
      const dynamic = join(process.cwd(), "app", ...parts.slice(0, -1));
      const hasDynamic = existsSync(dynamic) && require("fs").readdirSync(dynamic).some((d: string) => d.startsWith("["));
      expect(existsSync(fixed) || hasDynamic).toBe(true);
    });
  });

  it("has no #fragment or other-domain URLs", () => {
    entries.forEach((e) => {
      expect(e.url).not.toContain("#");
      expect(e.url.startsWith(SITE_URL)).toBe(true);
    });
  });

  it("lists every photo on the about page entry", () => {
    const about = entries.find((e) => e.url.endsWith("/about"));
    expect(about?.images).toEqual(PHOTOS.map((p) => `${SITE_URL}${p.src}`));
  });

  it("only references photos that exist in public/", () => {
    PHOTOS.forEach((p) => {
      expect(existsSync(join(process.cwd(), "public", p.src))).toBe(true);
      expect(p.alt).toMatch(/ridham pokiya/i);
    });
  });
});

describe("Robots", () => {
  const config = robots();
  const rules = config.rules as Array<{ userAgent: string; allow: string; disallow?: string }>;

  it.each(["*", "GPTBot", "OAI-SearchBot", "PerplexityBot", "Google-Extended", "ClaudeBot"])(
    "allows %s",
    (agent) => {
      expect(rules.find((r) => r.userAgent === agent)?.allow).toBe("/");
    }
  );

  it("blocks nothing", () => {
    rules.forEach((r) => expect(r.disallow).toBeUndefined());
  });

  it("points to the sitemap on the live domain", () => {
    expect(config.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });
});
