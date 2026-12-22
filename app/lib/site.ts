/**
 * Single source of truth for everything search engines are told about the site.
 * If the domain changes, change SITE_URL here (and the URLs in public/llms.txt).
 */
export const SITE_URL = "https://ridhampokiya.netlify.app";
export const PERSON_ID = `${SITE_URL}/#person`;

export const FULL_NAME = "Ridham Pokiya";
export const TITLE = "Ridham Pokiya | AWS Cloud & DevOps Engineer, Tesconix Founder";
export const DESCRIPTION =
  "Ridham Pokiya is an AWS cloud and DevOps engineer in Surat, India, and founder of Tesconix Technologies, Heeratrack (diamond ERP) and Validexio.";

/** Update when page content meaningfully changes; feeds sitemap <lastmod>. */
export const LAST_MODIFIED = new Date("2026-12-22");

export interface SitePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const PHOTOS: SitePhoto[] = [
  {
    src: "/images/ridham-pokiya-aws-cloud-devops-engineer.jpg",
    width: 1600,
    height: 2131,
    alt: "Ridham Pokiya, AWS cloud and DevOps engineer, standing beside a tan leather chair",
    caption: "Ridham Pokiya, AWS cloud and DevOps engineer from Surat, India",
  },
  {
    src: "/images/ridham-pokiya-founder-tesconix-technologies.jpg",
    width: 1600,
    height: 2132,
    alt: "Ridham Pokiya, founder of Tesconix Technologies, in a white Tesconix polo",
    caption: "Ridham Pokiya, founder of Tesconix Technologies",
  },
  {
    src: "/images/ridham-pokiya-portrait-black-and-white.jpg",
    width: 1600,
    height: 2132,
    alt: "Black and white portrait of Ridham Pokiya in a Tesconix Technologies polo",
    caption: "Portrait of Ridham Pokiya",
  },
  {
    src: "/images/ridham-pokiya-headshot-black-and-white.jpg",
    width: 1600,
    height: 2132,
    alt: "Black and white headshot of Ridham Pokiya smiling, wearing glasses",
    caption: "Headshot of Ridham Pokiya",
  },
  {
    src: "/images/ridham-pokiya-profile-photo.jpg",
    width: 1086,
    height: 1448,
    alt: "Ridham Pokiya in a black suit and sunglasses",
    caption: "Ridham Pokiya, entrepreneur and author",
  },
];

/** Shown on /about and mirrored in its FAQPage markup, so the two cannot drift. */
export const FAQS = [
  {
    q: "Who is Ridham Pokiya?",
    a: "Ridham Pokiya is an AWS cloud and DevOps engineer based in Surat, Gujarat, India. He is the founder of Tesconix Technologies and the builder of two software products: Heeratrack, an ERP for diamond businesses, and Validexio, a startup idea validation platform.",
  },
  {
    q: "What is Tesconix Technologies?",
    a: "Tesconix Technologies is a software and cloud engineering studio in Surat, India, founded by Ridham Pokiya. It works on AWS infrastructure, CI/CD automation, custom software and SaaS development.",
  },
  {
    q: "What is Heeratrack?",
    a: "Heeratrack is a multi-tenant ERP platform for diamond merchants and manufacturers. It tracks workers, salaries, chalans, production and stock. Its website is heeratrack.com.",
  },
  {
    q: "What is Validexio?",
    a: "Validexio is a platform that helps founders check a startup idea against competitor data and market sizing before they build it. Its website is validexio.com.",
  },
  {
    q: "What technologies does Ridham Pokiya work with?",
    a: "AWS (Lambda, S3, CloudFront, API Gateway, DynamoDB, Rekognition, IAM), Docker, Kubernetes, Terraform, Jenkins, GitHub Actions, Python, SQL, Bash, Java, React, Next.js and Node.js.",
  },
  {
    q: "Where did Ridham Pokiya study?",
    a: "He is studying for a Bachelor of Science in Information Technology at P P Savani University (PPSU) in Surat, 2024 to 2028, where he is a core member of the AWS Student Builder Group.",
  },
  {
    q: "Has Ridham Pokiya written a book?",
    a: "Yes. He is the author of Millionaire's Mindset: Transforming Dreams into Reality, published on Amazon Kindle in 2025.",
  },
  {
    q: "How can I hire or contact Ridham Pokiya?",
    a: "Email ridhampokiya10@gmail.com, book a call at calendly.com/ridhampokiya10, or message him on LinkedIn. He works with clients remotely and in Surat.",
  },
];

export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
