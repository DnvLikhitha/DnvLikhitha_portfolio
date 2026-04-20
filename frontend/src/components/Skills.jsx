import React from 'react';
import { Badge } from './ui/badge';
import '../styles/skills.css';

const Skills = ({ data }) => {
  const skillCategories = [
    { title: 'Languages', skills: data.languages },
    { title: 'Frameworks & Tools', skills: data.frameworks },
    { title: 'Databases & Cloud', skills: data.databases },
    { title: 'AI/ML', skills: data.aiml },
    { title: 'Core CS', skills: data.coreCS }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <h2 className="section-title"><span className="highlight">Skills</span></h2>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div 
              key={category.title}
              className="skill-category brutalist-card"
            >
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-badges">
                {category.skills.map((skill, idx) => (
                  <Badge 
                    key={idx} 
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
