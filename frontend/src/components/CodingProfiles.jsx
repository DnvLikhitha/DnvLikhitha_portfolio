import React from 'react';
import { Code2 } from 'lucide-react';
import '../styles/coding-profiles.css';

const CodingProfiles = ({ profiles }) => {
  return (
    <section id="coding-profiles" className="coding-profiles-section">
      <div className="section-container">
        <h2 className="section-title"><span className="highlight">200+</span> Problems Solved Across Platforms</h2>
        <div className="profiles-grid">
          {profiles.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-card brutalist-card"
            >
              <Code2 size={48} strokeWidth={3} />
              <h3 className="profile-name">{profile.name}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
