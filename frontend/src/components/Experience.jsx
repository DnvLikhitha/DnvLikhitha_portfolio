import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import '../styles/experience.css';

const Experience = ({ data }) => {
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
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">Work Experience</h2>
        <div className="experience-timeline">
          {data.map((exp, idx) => (
            <div 
              key={exp.id}
              className={`experience-card neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="experience-header">
                <div className="experience-icon">
                  <Briefcase size={24} />
                </div>
                <div className="experience-title-group">
                  <h3 className="experience-role">{exp.role}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                </div>
              </div>
              
              <div className="experience-duration">
                <Calendar size={16} />
                <span>{exp.duration}</span>
              </div>
              
              <ul className="experience-description">
                {exp.description.map((item, descIdx) => (
                  <li key={descIdx}>{item}</li>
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
