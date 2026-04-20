import React from 'react';
import '../styles/certifications.css';

const Certifications = ({ certifications, achievements }) => {
  return (
    <section id="achievements" className="certifications-section">
      <div className="section-container">
        <h2 className="section-title"><span className="highlight">Certifications</span> & Achievements</h2>
        
        <div className="certifications-container">
          <div className="cert-card brutalist-card">
            <h3 className="cert-title">Certifications</h3>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert.id} className="cert-item">
                  {cert.name}
                  <span className="cert-issuer">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="achievements-card brutalist-card">
            <h3 className="achievements-title">Achievements</h3>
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
