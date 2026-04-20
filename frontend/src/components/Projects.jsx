import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import '../styles/projects.css';

const Projects = ({ data }) => {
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
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {data.map((project, idx) => (
            <div 
              key={project.id}
              className={`project-card neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, techIdx) => (
                    <Badge key={techIdx} className="tech-badge">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="project-footer">
                <Button className="project-link-btn neumorphic-btn">
                  <ExternalLink size={18} />
                  <span>View Project</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
