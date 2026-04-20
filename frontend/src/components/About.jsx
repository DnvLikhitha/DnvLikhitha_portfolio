import React, { useEffect, useRef, useState } from 'react';
import '../styles/about.css';

const About = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        <div className={`about-card neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}>
          <p className="about-text">{data}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
