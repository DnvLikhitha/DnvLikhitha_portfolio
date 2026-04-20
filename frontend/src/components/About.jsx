import React from 'react';
import '../styles/about.css';

const About = ({ data }) => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <h2 className="section-title">About <span className="highlight">Me</span></h2>
        <div className="about-card brutalist-card">
          <p className="about-text">{data}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
