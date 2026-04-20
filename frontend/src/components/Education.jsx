import React from 'react';
import '../styles/education.css';

const Education = ({ data }) => {
  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <h2 className="section-title"><span className="highlight">Education</span></h2>
        <div className="education-grid">
          {data.map((edu) => (
            <div 
              key={edu.id}
              className="education-card brutalist-card"
            >
              <h3 className="education-degree">{edu.degree}</h3>
              <h4 className="education-institution">{edu.institution}</h4>
              <div className="education-gpa">{edu.gpa}</div>
              <div className="education-duration">{edu.duration}</div>
              <div className="education-location">{edu.location}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
