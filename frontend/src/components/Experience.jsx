import React from 'react';
import '../styles/experience.css';

const Experience = ({ data }) => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <h2 className="section-title"><span className="highlight">Experience</span></h2>
        <div className="experience-grid">
          {data.map((exp) => (
            <div 
              key={exp.id}
              className="experience-card brutalist-card"
            >
              <h3 className="experience-role">{exp.role}</h3>
              <h4 className="experience-company">{exp.company}</h4>
              <div className="experience-duration">{exp.duration}</div>
              
              <ul className="experience-description">
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
