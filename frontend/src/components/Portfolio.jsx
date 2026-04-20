import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/mock';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Education from './Education';
import Certifications from './Certifications';
import CodingProfiles from './CodingProfiles';
import Footer from './Footer';
import Navigation from './Navigation';
import CustomCursor from './CustomCursor';
import BackgroundOrbs from './BackgroundOrbs';
import '../styles/portfolio.css';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="portfolio-container">
      <CustomCursor />
      <BackgroundOrbs />
      <Navigation activeSection={activeSection} />
      
      <main className="portfolio-main">
        <Hero data={portfolioData.personal} />
        <About data={portfolioData.about} />
        <Skills data={portfolioData.skills} />
        <Experience data={portfolioData.experience} />
        <Projects data={portfolioData.projects} />
        <Education data={portfolioData.education} />
        <Certifications 
          certifications={portfolioData.certifications}
          achievements={portfolioData.achievements}
        />
        <CodingProfiles profiles={portfolioData.codingProfiles} />
        <Footer data={portfolioData.personal} />
      </main>
    </div>
  );
};

export default Portfolio;
