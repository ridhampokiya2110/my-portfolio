/**
 * COMPLETE SYSTEM TESTS — All Components Deep Tests
 * WHITE + GREY + BLACK BOX
 *
 * Tests EVERY component in the portfolio codebase:
 * Hero, About, Skills, Experience, Projects, Blog, Contact,
 * Footer, Navbar, StoneRail, CustomCursor, StructuredData
 *
 * Testing dimensions:
 * - Renders without crashing
 * - Required DOM structure
 * - Content accuracy (matches data.ts)
 * - Semantic HTML structure
 * - ARIA accessibility
 * - Interactive elements (links, buttons)
 * - Security (rel=noopener, no secrets)
 */

import fs from "fs";
import path from "path";
import React from "react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";

// ─────────────────────────────────────────────────────────────────────────────
// Global Mocks
// ─────────────────────────────────────────────────────────────────────────────
global.IntersectionObserver = jest.fn().mockImplementation((callback) => ({
  observe: jest.fn(() => callback([{ isIntersecting: true }])),
  disconnect: jest.fn(),
  unobserve: jest.fn(),
})) as unknown as typeof IntersectionObserver;

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

Object.defineProperty(window, "scrollY", { value: 0, writable: true });

// ─────────────────────────────────────────────────────────────────────────────
// HERO COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Hero from "../../app/components/Hero";

describe("Hero — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Hero />)).not.toThrow();
  });

  it("has section element with id='hero'", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector("section#hero")).toBeInTheDocument();
  });

  it("renders the full name RIDHAM POKIYA", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toMatch(/ridham pokiya/i);
  });

  it("renders h1 statement headline", () => {
    const { container } = render(<Hero />);
    const h1 = container.querySelector("h1");
    expect(h1).toBeInTheDocument();
    expect(h1?.textContent).toMatch(/i build cloud systems/i);
  });

  it("renders italicized emphasized keyword", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toMatch(/quietly/i);
  });

  it("renders founder positioning for Tesconix Technologies", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toMatch(/tesconix technologies/i);
  });

  it("renders Book an Architecture Call CTA", () => {
    const { container } = render(<Hero />);
    const cta = container.querySelector('a[href="#contact"]');
    expect(cta).toBeInTheDocument();
    expect(cta?.textContent).toMatch(/architecture call/i);
  });

  it("renders Selected Case Studies CTA", () => {
    const { container } = render(<Hero />);
    const caseStudies = container.querySelector('a[href="#work"]');
    expect(caseStudies).toBeInTheDocument();
  });

  it("renders rotating circular founder stamp", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toMatch(/ridham pokiya/i);
    expect(container.textContent).toMatch(/founder, tesconix/i);
  });

  it("renders verified credentials row (AWS, 20+ Deployments)", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toMatch(/aws cloud & devops/i);
    expect(container.textContent).toMatch(/20\+ deployments/i);
    expect(container.textContent).toMatch(/surat, india/i);
  });

  it("renders infinite ticker marquee with core domains", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toMatch(/cloud architecture/i);
    expect(container.textContent).toMatch(/heeratrack erp/i);
    expect(container.textContent).toMatch(/validexio platform/i);
  });

  it("does not expose private keys or tokens in DOM", () => {
    const { container } = render(<Hero />);
    expect(container.innerHTML).not.toMatch(/AKIA[0-9A-Z]{16}/);
    expect(container.innerHTML).not.toMatch(/sk-[a-zA-Z0-9]{32}/);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import About from "../../app/components/About";

describe("About — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<About />)).not.toThrow();
  });

  it("has section element with id='about'", () => {
    const { container } = render(<About />);
    expect(container.querySelector("section#about")).toBeInTheDocument();
  });

  it("renders h2 heading 'Who I Am'", () => {
    render(<About />);
    expect(screen.getByText(/who i am/i)).toBeInTheDocument();
  });

  it("renders the bio paragraph", () => {
    const { container } = render(<About />);
    expect(container.textContent).toMatch(/devops|cloud/i);
  });



  it("lists the AWS Student Builder credential", () => {
    render(<About />);
    expect(screen.getByText(/aws student builder group core member/i)).toBeInTheDocument();
  });

  it("has h2 with correct heading for SEO", () => {
    const { container } = render(<About />);
    const h2 = container.querySelector("h2");
    expect(h2?.textContent).toMatch(/who i am/i);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Skills from "../../app/components/Skills";

describe("Skills — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Skills />)).not.toThrow();
  });

  it("has section element with id='skills'", () => {
    const { container } = render(<Skills />);
    expect(container.querySelector("section#skills")).toBeInTheDocument();
  });

  it("renders h2 heading 'Technical Arsenal'", () => {
    render(<Skills />);
    expect(screen.getByText(/technical arsenal/i)).toBeInTheDocument();
  });

  it("renders Cloud category", () => {
    render(<Skills />);
    expect(screen.getAllByText(/cloud/i).length).toBeGreaterThanOrEqual(1);
  });

  it("renders DevOps category", () => {
    render(<Skills />);
    expect(screen.getByText(/devops/i)).toBeInTheDocument();
  });

  it("renders AWS skill item", () => {
    render(<Skills />);
    expect(screen.getByText("AWS")).toBeInTheDocument();
  });

  it("renders Docker skill item", () => {
    render(<Skills />);
    expect(screen.getByText("Docker")).toBeInTheDocument();
  });

  it("renders Terraform skill item", () => {
    render(<Skills />);
    expect(screen.getByText("Terraform")).toBeInTheDocument();
  });

  it("renders Kubernetes skill item", () => {
    render(<Skills />);
    expect(screen.getByText("Kubernetes")).toBeInTheDocument();
  });

  it("renders Python skill item", () => {
    render(<Skills />);
    expect(screen.getByText("Python")).toBeInTheDocument();
  });

  it("renders all 4 skill categories", () => {
    const { container } = render(<Skills />);
    const cards = container.querySelectorAll(".glass");
    expect(cards.length).toBeGreaterThanOrEqual(4);
  });

  it("renders skill level dots", () => {
    const { container } = render(<Skills />);
    const dots = container.querySelectorAll(".dot");
    expect(dots.length).toBeGreaterThan(0);
  });

  it("subtitle mentions production systems", () => {
    render(<Skills />);
    expect(screen.getByText(/production systems/i)).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Experience from "../../app/components/Experience";

describe("Experience — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Experience />)).not.toThrow();
  });

  it("has section element with id='experience'", () => {
    const { container } = render(<Experience />);
    expect(container.querySelector("section#experience")).toBeInTheDocument();
  });

  it("renders h2 heading 'Where I've Worked'", () => {
    render(<Experience />);
    expect(screen.getByText(/where i.ve worked/i)).toBeInTheDocument();
  });

  it("renders DevOps Intern title", () => {
    render(<Experience />);
    expect(screen.getByText(/devops intern/i)).toBeInTheDocument();
  });

  it("renders Deskcode Solution company name", () => {
    render(<Experience />);
    expect(screen.getByText(/deskcode solution/i)).toBeInTheDocument();
  });

  it("renders AWS Student Builder role", () => {
    render(<Experience />);
    expect(screen.getByText(/aws student builder/i)).toBeInTheDocument();
  });

  it("renders PPSU organisation", () => {
    render(<Experience />);
    expect(screen.getByText(/ppsu/i)).toBeInTheDocument();
  });

  it("renders Data Analyst Intern title", () => {
    render(<Experience />);
    expect(screen.getByText(/data analyst intern/i)).toBeInTheDocument();
  });

  it("renders Unified Mentor company", () => {
    render(<Experience />);
    expect(screen.getByText(/unified mentor/i)).toBeInTheDocument();
  });

  it("renders exactly 4 experience h3 headings", () => {
    const { container } = render(<Experience />);
    const h3s = container.querySelectorAll("h3");
    expect(h3s.length).toBe(4);
  });

  it("experience cards have glass class", () => {
    const { container } = render(<Experience />);
    const cards = container.querySelectorAll(".glass");
    expect(cards.length).toBeGreaterThanOrEqual(3);
  });

  it("renders date badges for each experience", () => {
    render(<Experience />);
    expect(screen.getAllByText(/internship/i).length).toBeGreaterThan(0);
  });

  it("renders timeline dots", () => {
    const { container } = render(<Experience />);
    const dots = container.querySelectorAll(".tl-dot");
    expect(dots.length).toBeGreaterThanOrEqual(3);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Projects from "../../app/components/Projects";

describe("Projects — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Projects />)).not.toThrow();
  });

  it("has section element with id='projects'", () => {
    const { container } = render(<Projects />);
    expect(container.querySelector("section#projects")).toBeInTheDocument();
  });

  it("renders Enterprise Engineering heading", () => {
    render(<Projects />);
    expect(screen.getByText(/enterprise engineering/i)).toBeInTheDocument();
  });

  it("renders SaaS Platforms Built heading", () => {
    render(<Projects />);
    expect(screen.getByText(/saas platforms built/i)).toBeInTheDocument();
  });

  it("renders Heeratrack project title", () => {
    render(<Projects />);
    const heeratrackEls = screen.getAllByText(/heeratrack/i);
    expect(heeratrackEls.length).toBeGreaterThanOrEqual(1);
  });

  it("renders Validexio project title", () => {
    render(<Projects />);
    const validexioEls = screen.getAllByText(/validexio/i);
    expect(validexioEls.length).toBeGreaterThanOrEqual(1);
  });

  it("renders Tesconix project title", () => {
    render(<Projects />);
    const tesconixEls = screen.getAllByText(/tesconix/i);
    expect(tesconixEls.length).toBeGreaterThanOrEqual(1);
  });

  it("renders Live Preview links for featured projects", () => {
    const { container } = render(<Projects />);
    const liveLinks = container.querySelectorAll('a[href*="heeratrack.com"], a[href*="validexio.com"]');
    expect(liveLinks.length).toBeGreaterThanOrEqual(2);
  });

  it("all project external links have rel=noopener noreferrer (security)", () => {
    const { container } = render(<Projects />);
    const externalLinks = container.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach((link) => {
      const rel = link.getAttribute("rel") ?? "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    });
  });

  it("renders Founder tags on featured projects", () => {
    render(<Projects />);
    const founderTags = screen.getAllByText(/founder/i);
    expect(founderTags.length).toBeGreaterThanOrEqual(1);
  });

  it("renders tech chips for each project", () => {
    const { container } = render(<Projects />);
    const chips = container.querySelectorAll(".chip");
    expect(chips.length).toBeGreaterThan(0);
  });

  it("renders h3 headings for featured project titles", () => {
    const { container } = render(<Projects />);
    const h3s = container.querySelectorAll("h3");
    expect(h3s.length).toBeGreaterThanOrEqual(2);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// SIDEPROJECTS COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import SideProjects from "../../app/components/SideProjects";

describe("SideProjects — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<SideProjects />)).not.toThrow();
  });

  it("has section element with id='side-projects'", () => {
    const { container } = render(<SideProjects />);
    expect(container.querySelector("section#side-projects")).toBeInTheDocument();
  });

  it("renders Open Source & Tools heading", () => {
    render(<SideProjects />);
    expect(screen.getByText(/open source/i)).toBeInTheDocument();
  });

  it("renders CloudLens project", () => {
    render(<SideProjects />);
    expect(screen.getByText(/cloudlens/i)).toBeInTheDocument();
  });

  it("renders CloudQuest project", () => {
    render(<SideProjects />);
    expect(screen.getByText(/cloudquest/i)).toBeInTheDocument();
  });

  it("renders Serverless Cloud Resume project", () => {
    render(<SideProjects />);
    expect(screen.getByText(/serverless cloud resume/i)).toBeInTheDocument();
  });

  it("renders side project cards", () => {
    const { container } = render(<SideProjects />);
    const cards = container.querySelectorAll(".lab-specimen");
    expect(cards.length).toBeGreaterThanOrEqual(6);
    // Each specimen opens its live site and shows the address it lives at.
    cards.forEach((card) => {
      const link = card.querySelector<HTMLAnchorElement>("h3 a")!;
      expect(link.target).toBe("_blank");
      expect(link.rel).toContain("noopener");
      expect(card.textContent).toContain(new URL(link.href).host);
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// BLOG COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Blog from "../../app/components/Blog";

describe("Blog — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Blog />)).not.toThrow();
  });

  it("has section element with id='blog'", () => {
    const { container } = render(<Blog />);
    expect(container.querySelector("section#blog")).toBeInTheDocument();
  });

  it("renders h2 heading 'Thoughts & Articles'", () => {
    render(<Blog />);
    expect(screen.getByText(/thoughts.*articles/i)).toBeInTheDocument();
  });

  it("renders at least 4 article cards", () => {
    const { container } = render(<Blog />);
    const articleLinks = container.querySelectorAll("a.glass");
    expect(articleLinks.length).toBeGreaterThanOrEqual(4);
  });

  it("renders Dev.to articles", () => {
    const { container } = render(<Blog />);
    const devtoLinks = container.querySelectorAll('a[href*="dev.to"]');
    expect(devtoLinks.length).toBeGreaterThan(0);
  });

  it("renders Medium articles", () => {
    const { container } = render(<Blog />);
    const mediumLinks = container.querySelectorAll('a[href*="medium.com"]');
    expect(mediumLinks.length).toBeGreaterThan(0);
  });

  it("all article links have rel=noopener noreferrer (security)", () => {
    const { container } = render(<Blog />);
    const externalLinks = container.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach((link) => {
      const rel = link.getAttribute("rel") ?? "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    });
  });

  it("renders Explore Medium link", () => {
    render(<Blog />);
    expect(screen.getByText(/explore medium/i)).toBeInTheDocument();
  });

  it("renders Explore Dev.to link", () => {
    render(<Blog />);
    expect(screen.getByText(/explore dev\.to/i)).toBeInTheDocument();
  });

  it("renders Explore AWS Builders link", () => {
    render(<Blog />);
    expect(screen.getByText(/explore aws builders/i)).toBeInTheDocument();
  });

  it("article cards show platform badge (Dev.to, Medium, AWS Builders)", () => {
    const { container } = render(<Blog />);
    expect(container.textContent).toMatch(/dev\.to|medium|aws builders/i);
  });

  it("article cards show reading time", () => {
    render(<Blog />);
    expect(screen.getAllByText(/min read/i).length).toBeGreaterThanOrEqual(1);
  });

  it("renders h3 headings for article titles", () => {
    const { container } = render(<Blog />);
    const h3s = container.querySelectorAll("h3");
    expect(h3s.length).toBeGreaterThanOrEqual(4);
  });

  it("renders Heeratrack article", () => {
    render(<Blog />);
    const heeratrackElements = screen.getAllByText(/heeratrack/i);
    expect(heeratrackElements.length).toBeGreaterThanOrEqual(1);
  });

  it("renders Validexio article", () => {
    render(<Blog />);
    const validexioElements = screen.getAllByText(/validexio/i);
    expect(validexioElements.length).toBeGreaterThanOrEqual(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Contact from "../../app/components/Contact";

describe("Contact — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Contact />)).not.toThrow();
  });

  it("has section element with id='contact'", () => {
    const { container } = render(<Contact />);
    expect(container.querySelector("section#contact")).toBeInTheDocument();
  });

  it("renders h2 heading 'Let's Connect'", () => {
    render(<Contact />);
    expect(screen.getByText(/let.s connect/i)).toBeInTheDocument();
  });

  it("renders email link with mailto:", () => {
    const { container } = render(<Contact />);
    const emailLink = container.querySelector('a[href^="mailto:"]');
    expect(emailLink).toBeInTheDocument();
    expect(emailLink?.getAttribute("href")).toContain("ridhampokiya10@gmail.com");
  });

  it("renders phone link with tel:", () => {
    const { container } = render(<Contact />);
    const phoneLink = container.querySelector('a[href^="tel:"]');
    expect(phoneLink).toBeInTheDocument();
    expect(phoneLink?.getAttribute("href")).toContain("9825954653");
  });

  it("renders GitHub link", () => {
    const { container } = render(<Contact />);
    const githubLink = container.querySelector('a[href*="github.com"]');
    expect(githubLink).toBeInTheDocument();
  });

  it("renders LinkedIn link", () => {
    const { container } = render(<Contact />);
    const linkedinLink = container.querySelector('a[href*="linkedin.com"]');
    expect(linkedinLink).toBeInTheDocument();
  });

  it("renders Instagram link", () => {
    const { container } = render(<Contact />);
    const instagramLink = container.querySelector('a[href*="instagram.com"]');
    expect(instagramLink).toBeInTheDocument();
  });

  it("renders WhatsApp link", () => {
    const { container } = render(<Contact />);
    const whatsappLink = container.querySelector('a[href*="wa.me"]');
    expect(whatsappLink).toBeInTheDocument();
  });

  it("renders Upwork link in Contact", () => {
    const { container } = render(<Contact />);
    const upworkLink = container.querySelector('a[href*="upwork.com"]');
    expect(upworkLink).toBeInTheDocument();
  });

  it("renders Fiverr link in Contact", () => {
    const { container } = render(<Contact />);
    const fiverrLink = container.querySelector('a[href*="fiverr.com"]');
    expect(fiverrLink).toBeInTheDocument();
  });

  it("renders Dev.to link in Contact", () => {
    const { container } = render(<Contact />);
    const devtoLink = container.querySelector('a[href*="dev.to"]');
    expect(devtoLink).toBeInTheDocument();
  });

  it("all external links have rel=noopener noreferrer (security)", () => {
    const { container } = render(<Contact />);
    const externalLinks = container.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach((link) => {
      const rel = link.getAttribute("rel") ?? "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    });
  });

  it("shows role/profession mention in subheading", () => {
    render(<Contact />);
    const matches = screen.getAllByText(/devops|cloud|saas|engineer/i);
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });

  it("renders social grid with 4 items", () => {
    const { container } = render(<Contact />);
    const socialLinks = container.querySelectorAll(".grid-4 a, a.glass");
    expect(socialLinks.length).toBeGreaterThanOrEqual(4);
  });

  it("shows email address text in the DOM", () => {
    render(<Contact />);
    expect(screen.getByText(/ridhampokiya10@gmail.com/i)).toBeInTheDocument();
  });

  it("shows phone number text in the DOM", () => {
    render(<Contact />);
    expect(screen.getByText(/\+91/i)).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Footer from "../../app/components/Footer";

describe("Footer — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Footer />)).not.toThrow();
  });

  it("renders a footer HTML element", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector("footer")).toBeInTheDocument();
  });

  it("renders Ridham Pokiya attribution", () => {
    render(<Footer />);
    expect(screen.getByText(/built by ridham pokiya/i)).toBeInTheDocument();
  });

  it("links to the about and services pages", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector('a[href="/about"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="/services"]')).toBeInTheDocument();
  });

  it("shows the current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it("shows 'Designed & Built by'", () => {
    render(<Footer />);
    expect(screen.getByText(/designed.*built/i)).toBeInTheDocument();
  });

  it("shows 'Stable System' status", () => {
    render(<Footer />);
    expect(screen.getByText(/stable system/i)).toBeInTheDocument();
  });

  it("renders the brand logo", () => {
    render(<Footer />);
    expect(screen.getAllByText(/ridham/i).length).toBeGreaterThanOrEqual(1);
  });

  it("has a pulse-dot status indicator", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector(".pulse-dot")).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import Navbar from "../../app/components/Navbar";

describe("Navbar — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<Navbar />)).not.toThrow();
  });

  it("renders a header element", () => {
    const { container } = render(<Navbar />);
    expect(container.querySelector("header")).toBeInTheDocument();
  });

  it("renders a nav element", () => {
    const { container } = render(<Navbar />);
    expect(container.querySelector("nav")).toBeInTheDocument();
  });

  it("renders brand logo link", () => {
    const { container } = render(<Navbar />);
    const logoLink = container.querySelector('a[href="#hero"]');
    expect(logoLink).toBeInTheDocument();
    expect(logoLink?.textContent).toMatch(/ridham/i);
  });

  it("renders About nav link", () => {
    render(<Navbar />);
    expect(screen.getByText(/^About$/i)).toBeInTheDocument();
  });

  it("renders Services nav link", () => {
    render(<Navbar />);
    expect(screen.getByText(/^Services$/i)).toBeInTheDocument();
  });

  it("renders Work nav link", () => {
    render(<Navbar />);
    expect(screen.getByText(/^Work$/i)).toBeInTheDocument();
  });

  it("renders Contact nav link", () => {
    render(<Navbar />);
    expect(screen.getByText(/^Contact$/i)).toBeInTheDocument();
  });

  it("renders Book a Call CTA", () => {
    render(<Navbar />);
    expect(screen.getByText(/book a call/i)).toBeInTheDocument();
  });

  it("nav links point to correct anchors", () => {
    const { container } = render(<Navbar />);
    expect(container.querySelector('a[href="#about"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="#services"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="#work"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="#contact"]')).toBeInTheDocument();
  });

  it("renders scroll progress bar", () => {
    const { container } = render(<Navbar />);
    expect(container.querySelector(".scroll-bar")).toBeInTheDocument();
  });

  it("scroll bar has aria-hidden for accessibility", () => {
    const { container } = render(<Navbar />);
    const scrollBar = container.querySelector(".scroll-bar");
    expect(scrollBar?.getAttribute("aria-hidden")).toBeTruthy();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// STONERAIL COMPONENT — phone section control
// ─────────────────────────────────────────────────────────────────────────────
import StoneRail, { CHAPTERS } from "../../app/components/StoneRail";
import { FACETS, facetsCut, stonePoints } from "../../app/lib/brilliant";

describe("StoneRail", () => {
  const setup = () => {
    CHAPTERS.forEach(({ id }, i) => {
      const el = document.createElement("section");
      el.id = id;
      el.dataset.fake = "1";
      el.getBoundingClientRect = () => ({ top: (i + 1) * 1000 - window.scrollY }) as DOMRect;
      document.body.appendChild(el);
    });
    window.scrollTo = jest.fn() as unknown as typeof window.scrollTo;
    return render(<StoneRail />);
  };
  afterEach(() => document.querySelectorAll("[data-fake]").forEach((el) => el.remove()));

  it("exposes a named slider covering every chapter", () => {
    const { container } = setup();
    const slider = container.querySelector('[role="slider"]')!;
    expect(slider).toHaveAttribute("aria-label", "Jump to section");
    expect(slider).toHaveAttribute("aria-valuemax", String(CHAPTERS.length));
    expect(slider).toHaveAttribute("aria-valuetext", "Portraits");
  });

  it("jumps with the keyboard", () => {
    const { container } = setup();
    const slider = container.querySelector('[role="slider"]')!;
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 2000, behavior: "instant" });
    fireEvent.keyDown(slider, { key: "End" });
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: CHAPTERS.length * 1000, behavior: "instant" });
  });

  it("ignores keys that are not its own", () => {
    const { container } = setup();
    fireEvent.keyDown(container.querySelector('[role="slider"]')!, { key: "Tab" });
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("every chapter exists as a section on the home page", () => {
    const dir = path.join(process.cwd(), "app/components");
    const source = fs.readdirSync(dir).filter((f) => f.endsWith(".tsx") && f !== "StoneRail.tsx")
      .map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
    CHAPTERS.forEach(({ id }) => expect(source).toContain(`id="${id}"`));
  });

  it("finishes all 33 facets, and a true circle, only at the last chapter", () => {
    expect(FACETS).toHaveLength(33);
    expect(facetsCut(CHAPTERS.length - 1, CHAPTERS.length)).toBeLessThan(33);
    expect(facetsCut(CHAPTERS.length, CHAPTERS.length)).toBe(33);
    stonePoints(1, 0.4).slice(16).forEach(([x, y]) => expect(Math.hypot(x, y)).toBeCloseTo(46));
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// CUSTOMCURSOR COMPONENT — Full System Tests
// ─────────────────────────────────────────────────────────────────────────────
import CustomCursor from "../../app/components/CustomCursor";

describe("CustomCursor — complete system tests", () => {
  it("renders without crashing", () => {
    expect(() => render(<CustomCursor />)).not.toThrow();
  });

  it("renders cursor dot element with class cur-dot", () => {
    const { container } = render(<CustomCursor />);
    expect(container.querySelector(".cur-dot")).toBeInTheDocument();
  });

  it("cursor dot has aria-hidden for accessibility", () => {
    const { container } = render(<CustomCursor />);
    const dot = container.querySelector(".cur-dot");
    expect(dot?.getAttribute("aria-hidden")).toBeTruthy();
  });

  it("renders only one cursor dot element", () => {
    const { container } = render(<CustomCursor />);
    const dots = container.querySelectorAll(".cur-dot");
    expect(dots.length).toBe(1);
  });
});

describe("About — honest credentials", () => {
  it("does not claim an AWS certification Ridham does not hold", () => {
    const { container } = render(<About />);
    expect(container.textContent).not.toMatch(/aws certified/i);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// CERTIFICATES — must match public/certificate.pdf exactly
// ─────────────────────────────────────────────────────────────────────────────
import Certificates from "../../app/components/Certificates";
import { CERTIFICATE_COUNT, ISSUERS } from "../../app/lib/certificates";

describe("Certificates", () => {
  const all = ISSUERS.flatMap((i) => i.certificates);

  it("lists the 29 certificates in the PDF, one per PDF page except the duplicate", () => {
    expect(CERTIFICATE_COUNT).toBe(29);
    const pages = all.map((c) => c.page).sort((a, b) => a - b);
    expect(new Set(pages).size).toBe(29);
    // Page 6 repeats page 5 (same course, same verify code).
    expect(pages).toEqual(Array.from({ length: 30 }, (_, i) => i + 1).filter((p) => p !== 6));
  });

  it("renders every certificate with a link to its PDF page", () => {
    const { container } = render(<Certificates />);
    all.forEach((c) => {
      expect(container.querySelector(`a[href="/certificate.pdf#page=${c.page}"]`)).toHaveTextContent(c.title);
    });
  });

  it("offers verify links only to the issuers' own sites", () => {
    const { container } = render(<Certificates />);
    const links = [...container.querySelectorAll<HTMLAnchorElement>('a[aria-label^="Verify"]')];
    expect(links).toHaveLength(all.filter((c) => c.verify).length);
    links.forEach((a) => {
      expect(a.href).toMatch(/^https:\/\/(coursera\.org|www\.credly\.com)\//);
      expect(a.rel).toContain("noopener");
    });
  });

  it("opens the long list on phones with a labelled button", () => {
    render(<Certificates />);
    const button = screen.getByRole("button", { name: /show all 21 from amazon web services/i });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});

// ═══════════════════════════════════════════════════════════════════════
// Memoji and the guide
// ═══════════════════════════════════════════════════════════════════════
import Memoji from "../../app/components/Memoji";
import MemojiGuide, { TIPS } from "../../app/components/MemojiGuide";

describe("Memoji", () => {
  it("is the tesconix.com Memoji, without the Tesconix name on the polo", () => {
    const { container } = render(<Memoji label="Memoji of Ridham Pokiya" />);
    expect(screen.getByRole("img", { name: "Memoji of Ridham Pokiya" })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/tesconix/i);
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 200 220");
  });

  it("crops to head and shoulders like the guide button", () => {
    const { container } = render(<Memoji crop />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("viewBox")).toBe("22 18 156 168");
    expect(svg.getAttribute("aria-hidden")).toBe("true");
  });

  it("gives every drawing its own gradient ids", () => {
    const { container } = render(
      <>
        <Memoji />
        <Memoji />
      </>
    );
    const ids = [...container.querySelectorAll("[id]")].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("appears in About and Contact, with no gem character beside it", () => {
    const about = render(<About />);
    expect(about.container.querySelector(".about-memoji svg")).not.toBeNull();
    about.unmount();
    const contact = render(<Contact />);
    const cast = contact.container.querySelector(".contact-cast")!;
    expect(cast.getAttribute("aria-hidden")).toBe("true");
    expect(cast.querySelectorAll("svg")).toHaveLength(1);
    contact.unmount();
  });
});

describe("Memoji guide", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("has a tip for every section of the page", () => {
    const ids = TIPS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    ["hero", "products", "approach", "experience", "skills", "certificates", "side-projects", "contact"].forEach((id) =>
      expect(ids).toContain(id)
    );
    TIPS.forEach((t) => expect(t.text.length).toBeGreaterThan(10));
  });

  it("opens and closes from the Memoji button, and with Escape", () => {
    render(<MemojiGuide />);
    act(() => {
      jest.advanceTimersByTime(1500);
    });
    const button = screen.getAllByRole("button").find((b) => b.hasAttribute("aria-expanded"))!;
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Certificates tabs", () => {
  it("shows one issuer at a time and moves with the arrow keys", () => {
    render(<Certificates />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(ISSUERS.length);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName(`${ISSUERS[1].name}, ${ISSUERS[1].certificates.length} certificates`);
    fireEvent.keyDown(tabs[1], { key: "ArrowRight" });
    expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tabs[2], { key: "End" });
    expect(tabs[ISSUERS.length - 1]).toHaveAttribute("aria-selected", "true");
  });
});

import PinnedTrack from "../../app/components/PinnedTrack";

describe("PinnedTrack", () => {
  it("is a labelled group that keeps every panel in the page", () => {
    render(
      <PinnedTrack label="Example" steps={["One", "Two"]}>
        <div data-panel>First</div>
        <div data-panel>Second</div>
      </PinnedTrack>
    );
    const group = screen.getByRole("group", { name: "Example" });
    expect(group).toHaveTextContent("First");
    expect(group).toHaveTextContent("Second");
  });
});
