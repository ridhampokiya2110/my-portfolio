import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import Services from "./components/Services";
import Products from "./components/Products";
import Approach from "./components/Approach";
import About from "./components/About";
import ExecutiveGallery from "./components/ExecutiveGallery";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Blog from "./components/Blog";
import SideProjects from "./components/SideProjects";
import Books from "./components/Books";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import StoneRail from "./components/StoneRail";
import MemojiGuide from "./components/MemojiGuide";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Nav */}
      <Navbar />

      {/* Content */}
      <main>
        <Hero />
        <ExecutiveGallery />
        <SelectedWork />
        <Services />
        <Products />
        <Approach />
        <About />
        <Experience />
        <Skills />
        <Certificates />
        <Blog />
        <SideProjects />
        <Books />
        <Contact />
      </main>

      <Footer />
      <StoneRail />
      <MemojiGuide />
    </>
  );
}
