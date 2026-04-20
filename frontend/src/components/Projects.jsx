import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import '../styles/projects.css';

const Projects = ({ data }) => {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <h2 className="section-title"><span className="highlight">Projects</span></h2>
        <div className="projects-grid">
          {data.map((project) => (
            <div 
              key={project.id}
              className="project-card brutalist-card"
            >
              <h3 className="project-title">{project.title}</h3>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <Badge key={idx} className="tech-badge">
                    {tech}
                  </Badge>
                ))}
              </div>
              
              <a 
                href={project.link || "#"} 
                target="_blank" 
                rel="noreferrer"
                className="project-link-btn brutalist-btn"
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={20} />
                <span>View Project</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
