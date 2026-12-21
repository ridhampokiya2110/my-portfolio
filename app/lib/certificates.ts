/**
 * Every certificate in public/certificate.pdf, and nothing else.
 * Titles and dates are copied from the certificates themselves. `page` is the
 * page of that PDF; `verify` is the issuer's own check, where one exists
 * (all were checked to open on 2026-12-21). The PDF holds one course twice
 * (pages 5 and 6), so 30 pages give 29 certificates.
 */

export const CERTIFICATE_PDF = "/certificate.pdf";

export interface Certificate {
  title: string;
  /** Where it was taken, when that differs from the issuer. */
  via: string;
  /** ISO date printed on the certificate. */
  date: string;
  page: number;
  verify?: string;
}

export interface Issuer {
  name: string;
  certificates: Certificate[];
}

const AWS_TC = "AWS Training & Certification";

export const ISSUERS: Issuer[] = [
  {
    name: "Amazon Web Services",
    certificates: [
      { title: "AWS Security Eng. - Intro to AWS Cloud Sec & Role Workflow", via: "Coursera", date: "2026-09-27", page: 7, verify: "https://coursera.org/verify/ZSLUQ6NMTN7R" },
      { title: "Gen AI Dev- Analyze Requirements & Design GenAI Solutions", via: "Coursera", date: "2026-09-21", page: 8, verify: "https://coursera.org/verify/RM2AJHZV56TL" },
      { title: "Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02 - English)", via: AWS_TC, date: "2026-05-11", page: 30 },
      { title: "DevOps and AI on AWS: CI/CD for Generative AI Applications", via: "Coursera", date: "2026-02-07", page: 3, verify: "https://coursera.org/verify/3SAZDCR6EABF" },
      { title: "DevOps and AI on AWS: Upgrading Apps with Generative AI", via: "Coursera", date: "2026-01-12", page: 5, verify: "https://coursera.org/verify/F6Z1LILP7INM" },
      { title: "Advanced CloudFormation: Macros", via: AWS_TC, date: "2025-12-25", page: 17 },
      { title: "AWS Academy Graduate - Generative AI Foundations - Training Badge", via: "AWS Academy, 12 hours", date: "2025-11-02", page: 16, verify: "https://www.credly.com/badges/93e35fdd-eaf9-4eb5-a0ff-927fbdcd3c2e" },
      { title: "AWS Academy Graduate - AWS Academy Cloud Foundations", via: "AWS Academy, 20 hours", date: "2025-09-22", page: 15, verify: "https://www.credly.com/go/mR3Uav73" },
      { title: "AWS Cloud Development Kit (CDK) Getting Started", via: AWS_TC, date: "2025-09-11", page: 19 },
      { title: "AWS Technical Essentials", via: AWS_TC, date: "2025-08-21", page: 21 },
      { title: "Exam Prep Plan Overview: AWS Certified Cloud Practitioner (CLF-C02 - English)", via: AWS_TC, date: "2025-08-19", page: 24 },
      { title: "Managing Applications at Scale with Amazon ECS", via: AWS_TC, date: "2025-08-18", page: 26 },
      { title: "Amazon Bedrock Getting Started", via: AWS_TC, date: "2025-08-15", page: 18 },
      { title: "Amazon DevOps Guru Getting Started", via: AWS_TC, date: "2025-07-28", page: 22 },
      { title: "AWS Cloud Practitioner Essentials", via: AWS_TC, date: "2025-07-19", page: 20 },
      { title: "Amazon Q - Generative AI-powered Assistant Learning Plan", via: AWS_TC, date: "2025-06-24", page: 25 },
      { title: "Getting Started with DevOps on AWS", via: AWS_TC, date: "2025-06-14", page: 23 },
      { title: "Advanced Testing Practices Using AWS DevOps Tools", via: AWS_TC, date: "2025-05-31", page: 27 },
      { title: "Cloud Security Essentials for Executives", via: AWS_TC, date: "2025-05-26", page: 28 },
      { title: "Cloud for CISOs", via: AWS_TC, date: "2025-05-25", page: 29 },
      { title: "Introduction to Information Technology and AWS Cloud", via: "Coursera", date: "2025-01-27", page: 4, verify: "https://coursera.org/verify/TIIL9YO5JML7" },
    ],
  },
  {
    name: "IBM",
    certificates: [
      { title: "Introduction to Agile Development and Scrum", via: "Coursera", date: "2026-09-21", page: 10, verify: "https://coursera.org/verify/VV3DM126O911" },
      { title: "Introduction to Cloud Computing", via: "Coursera", date: "2026-02-16", page: 1, verify: "https://coursera.org/verify/YWPFUVJRPXI1" },
      { title: "Introduction to DevOps", via: "Coursera", date: "2026-01-31", page: 2, verify: "https://coursera.org/verify/CPNA3ZYWC4NU" },
      // The issuer's own check page did not respond when tested, so only the PDF page is linked.
      { title: "Data Science 101", via: "IBM SkillsBuild", date: "2026-01-05", page: 14 },
    ],
  },
  {
    name: "University of Pennsylvania",
    certificates: [
      { title: "Data Analysis Using Python", via: "Coursera", date: "2026-01-18", page: 11, verify: "https://coursera.org/verify/N5CMTRQHNSJ6" },
      { title: "Introduction to Python Programming", via: "Coursera", date: "2026-01-10", page: 12, verify: "https://coursera.org/verify/Q8WLEBO1P906" },
    ],
  },
  {
    name: "Board Infinity",
    certificates: [
      { title: ".NET FullStack Developer", via: "Coursera specialization, 3 courses", date: "2026-02-23", page: 13, verify: "https://coursera.org/verify/specialization/2T6CFZZP0YC4" },
    ],
  },
  {
    name: "Coursera Project Network",
    certificates: [
      { title: "Create a Virtual Private Cloud (VPC) Using AWS", via: "Guided project", date: "2025-08-19", page: 9, verify: "https://coursera.org/verify/KJGZUUNUIW4Z" },
    ],
  },
];

export const CERTIFICATE_COUNT = ISSUERS.reduce((n, i) => n + i.certificates.length, 0);
