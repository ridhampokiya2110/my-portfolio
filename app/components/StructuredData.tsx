/**
 * Site-wide JSON-LD: one connected entity graph (person, companies, products, book).
 * Page-specific markup (ProfilePage, FAQPage, Service) lives on the page that
 * visibly shows that content. Only state facts here that the site also shows.
 */
import { DESCRIPTION, FULL_NAME, PERSON_ID, PHOTOS, SITE_URL, jsonLd } from "../lib/site";
import { CERTIFICATE_PDF, ISSUERS } from "../lib/certificates";

const ORG_ID = "https://www.tesconix.com/#organization";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: FULL_NAME,
  givenName: "Ridham",
  familyName: "Pokiya",
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}/about`,
  image: PHOTOS.map((p) => ({
    "@type": "ImageObject",
    url: `${SITE_URL}${p.src}`,
    contentUrl: `${SITE_URL}${p.src}`,
    width: p.width,
    height: p.height,
    caption: p.caption,
  })),
  jobTitle: ["Founder", "AWS Cloud & DevOps Engineer"],
  description: DESCRIPTION,
  nationality: { "@type": "Country", name: "India" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  email: "ridhampokiya10@gmail.com",
  telephone: "+91-9825954653",
  worksFor: { "@id": ORG_ID },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "P P Savani University",
    alternateName: "PPSU",
    url: "https://ppsu.ac.in",
  },
  // Course certificates exactly as listed in public/certificate.pdf and the Certificates section.
  hasCredential: ISSUERS.flatMap((issuer) =>
    issuer.certificates.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      credentialCategory: "certificate",
      dateCreated: c.date,
      recognizedBy: { "@type": "Organization", name: issuer.name },
      url: c.verify ?? `${SITE_URL}${CERTIFICATE_PDF}#page=${c.page}`,
    }))
  ),
  knowsAbout: [
    "DevOps",
    "Amazon Web Services",
    "Cloud architecture",
    "Serverless computing",
    "CI/CD",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Software as a service",
    "Enterprise resource planning",
  ],
  // Only profiles that resolve publicly. dev.to/ridhampokiya2110 is suspended
  // (checked 2026-12-14); add it back once it is public again.
  sameAs: [
    "https://www.linkedin.com/in/ridham-pokiya-b7974a249",
    "https://github.com/ridhampokiya2110",
    "https://medium.com/@ridhampokiya10",
    "https://www.instagram.com/___r._.p___",
    "https://builder.aws.com/community/@ridhampokiya10",
    "https://www.upwork.com/freelancers/~01ee772074df98347e",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: FULL_NAME,
  description: DESCRIPTION,
  publisher: { "@id": PERSON_ID },
  inLanguage: "en",
};

const tesconixSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Tesconix Technologies",
  alternateName: "Tesconix",
  url: "https://www.tesconix.com",
  sameAs: ["https://dev.to/tesconix_technologies"],
  logo: `${SITE_URL}/images/tesconix-technologies-logo.png`,
  description:
    "Software and cloud engineering studio in Surat, India, working on AWS infrastructure, CI/CD automation, custom software and SaaS development.",
  founder: { "@id": PERSON_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
};

const bookSchema = {
  "@context": "https://schema.org",
  "@type": "Book",
  "@id": `${SITE_URL}/#book`,
  name: "Millionaire's Mindset: Transforming Dreams into Reality",
  author: { "@id": PERSON_ID },
  datePublished: "2025",
  bookFormat: "https://schema.org/EBook",
  inLanguage: "en",
  url: "https://www.amazon.com/dp/B0DXZZJYHM",
  sameAs:
    "https://www.amazon.in/Millionaires-Mindset-Transforming-Dreams-Reality-ebook/dp/B0DY96N314",
};

const products = [
  {
    name: "Heeratrack",
    url: "https://www.heeratrack.com",
    applicationCategory: "BusinessApplication",
    description:
      "Multi-tenant ERP for diamond merchants: workers, salaries, chalans, production and stock.",
  },
  {
    name: "Validexio",
    url: "https://validexio.com",
    applicationCategory: "BusinessApplication",
    description:
      "Startup idea validation platform with competitor data and market sizing for founders.",
  },
  {
    name: "CloudLens: AI Image Auditor",
    url: "https://d6rq0nk83y8qw.cloudfront.net/",
    applicationCategory: "UtilitiesApplication",
    description: "Event-driven serverless image analysis using AWS Lambda, Rekognition and S3.",
  },
  {
    name: "CloudQuest Trivia Game",
    url: "https://d3s7gaidpnlw9m.cloudfront.net/",
    applicationCategory: "GameApplication",
    description: "Serverless quiz platform using API Gateway, DynamoDB and Lambda.",
  },
];

const projectsListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Software built by Ridham Pokiya",
  numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "SoftwareApplication",
      operatingSystem: "Web",
      creator: { "@id": PERSON_ID },
      ...p,
    },
  })),
};

export const SCHEMAS = [
  personSchema,
  websiteSchema,
  tesconixSchema,
  bookSchema,
  projectsListSchema,
];

export default function StructuredData() {
  return (
    <>
      {SCHEMAS.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(schema)}
        />
      ))}
    </>
  );
}
