import React, { useEffect, useRef, useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { Badge } from './ui/badge';
import '../styles/certifications.css';

const Certifications = ({ certifications, achievements }) => {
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
    <section id="certifications" className="certifications-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">Certifications & Achievements</h2>
        
        <div className="certifications-grid">
          <div className={`cert-block neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}>
            <div className="cert-header">
              <Award size={28} />
              <h3>Certifications</h3>
            </div>
            <div className="cert-list">
              {certifications.map((cert) => (
                <div key={cert.id} className="cert-item">
                  <h4 className="cert-name">{cert.name}</h4>
                  <Badge className="cert-issuer">{cert.issuer}</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className={`achievements-block neumorphic-card ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: '150ms' }}>
            <div className="achievements-header">
              <Trophy size={28} />
              <h3>Achievements</h3>
            </div>
            <ul className="achievements-list">
              {achievements.map((achievement, idx) => (
                <li key={idx} className="achievement-item">
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
