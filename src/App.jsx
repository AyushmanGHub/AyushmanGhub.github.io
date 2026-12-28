/**
 * Root application component.
 */

import React from "react";

import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { aboutContent, navLinks, projects, siteConfig, skills } from "./data/siteData";

import "./styles.css";

const App = () => {
  return (
    <div id="page-root" className="page-root">
      <Header navLinks={navLinks} />
      <main>
        <Home name={siteConfig.name} titles={siteConfig.titles} resumeUrl={siteConfig.resumeUrl} />
        <About
          heading={aboutContent.heading}
          paragraphs={aboutContent.paragraphs}
          skills={skills}
        />
        <Projects projects={projects} />
      </main>
      <Footer
        name={siteConfig.name}
        socialLinks={siteConfig.socialLinks}
        assistantAppUrl={siteConfig.assistantAppUrl}
      />
    </div>
  );
};

export default App;
