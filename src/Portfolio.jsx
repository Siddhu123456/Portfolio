import { useState } from "react";
import useActiveSection from "./hooks/useActiveSection";
import { NAV_ITEMS } from "./data/data";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Domains from "./components/Domains";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const ALL_SECTIONS = ["hero", ...NAV_ITEMS];

export default function Portfolio() {
  const activeSection = useActiveSection(ALL_SECTIONS);
  const [highlightDomain, setHighlightDomain] = useState(null);

  function handleSkillClick(domain) {
    document.getElementById("domains")?.scrollIntoView({ behavior: "smooth" });
    setHighlightDomain(domain);
    setTimeout(() => setHighlightDomain(null), 1800);
  }

  return (
    <div className="bg-[#0A0E14] text-[#E8EAED] font-[\'Space_Grotesk\',system-ui,sans-serif] leading-[1.55] overflow-x-hidden min-h-screen">
      <Nav activeSection={activeSection} />

      <Hero />
      <About />
      <Domains highlightDomain={highlightDomain} />
      <Projects />
      <Skills
        highlightDomain={highlightDomain}
        setHighlightDomain={setHighlightDomain}
        onSkillClick={handleSkillClick}
      />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
