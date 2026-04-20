import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import '../styles/education.css';

const Education = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
    <section id="education" className="education-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          {data.map((edu, idx) => (
            <div 
              key={edu.id}
              className={`education-card neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="education-icon">
                <GraduationCap size={32} />
              </div>
              
              <h3 className="education-degree">{edu.degree}</h3>
              <h4 className="education-institution">{edu.institution}</h4>
              
              <div className="education-details">
                <div className="education-gpa">
                  <span className="gpa-label">GPA:</span>
                  <span className="gpa-value">{edu.gpa}</span>
                </div>
                <div className="education-duration">{edu.duration}</div>
                <div className="education-location">
                  <MapPin size={14} />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
