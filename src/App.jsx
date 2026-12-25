import React from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Expertise from "./components/sections/Expertise";
import Journey from "./components/sections/Journey";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Expertise />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}