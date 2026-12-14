import { existsSync } from "fs";
import { join } from "path";
import { SCHEMAS } from "../../app/components/StructuredData";
import { FAQS, PERSON_ID, SITE_URL, jsonLd } from "../../app/lib/site";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const get = (type: string) => SCHEMAS.find((s) => s["@type"] === type) as any;

describe("Structured data", () => {
  it("describes the person on the live domain", () => {
    const person = get("Person");
    expect(person["@id"]).toBe(PERSON_ID);
    expect(person.name).toBe("Ridham Pokiya");
    expect(person.url).toBe("https://ridhampokiya.netlify.app");
    expect(person.affiliation.name).toBe("P P Savani University");
  });

  it("uses person images that exist", () => {
    const images = get("Person").image as { url: string }[];
    expect(images.length).toBeGreaterThanOrEqual(3);
    images.forEach((i) =>
      expect(existsSync(join(process.cwd(), "public", i.url.replace(SITE_URL, "")))).toBe(true)
    );
  });

  it("connects company, book and site to the same person", () => {
    expect(get("Organization").founder["@id"]).toBe(PERSON_ID);
    expect(get("Book").author["@id"]).toBe(PERSON_ID);
    expect(get("WebSite").publisher["@id"]).toBe(PERSON_ID);
  });

  it("never mentions dead or misspelled domains", () => {
    expect(JSON.stringify(SCHEMAS)).not.toMatch(/vercel\.app|validexiio|ridhampokiya\.com/i);
  });

  it("has complete FAQ entries", () => {
    expect(FAQS.some((f) => f.q === "Who is Ridham Pokiya?")).toBe(true);
    FAQS.forEach((f) => expect(f.a.length).toBeGreaterThan(40));
  });

  it("escapes < so JSON-LD cannot close its script tag", () => {
    expect(jsonLd({ a: "</script>" }).__html).not.toContain("<");
  });
});
