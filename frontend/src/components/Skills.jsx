import React, { useEffect, useRef, useState } from 'react';
import { Badge } from './ui/badge';
import '../styles/skills.css';

const Skills = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skillCategories = [
    { title: 'Languages', skills: data.languages, delay: 0 },
    { title: 'Core CS', skills: data.coreCS, delay: 100 },
    { title: 'Frameworks & Tools', skills: data.frameworks, delay: 200 },
    { title: 'Databases & Cloud', skills: data.databases, delay: 300 },
    { title: 'AI/ML', skills: data.aiml, delay: 400 }
  ];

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
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div 
              key={category.title}
              className={`skill-category neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}
              style={{ animationDelay: `${category.delay}ms` }}
            >
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-badges">
                {category.skills.map((skill, skillIdx) => (
                  <Badge 
                    key={skillIdx} 
                    className="skill-badge"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
