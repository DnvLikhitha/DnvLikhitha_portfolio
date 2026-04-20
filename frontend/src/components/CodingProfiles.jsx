import React, { useEffect, useRef, useState } from 'react';
import { Code2, Terminal, Trophy } from 'lucide-react';
import { Button } from './ui/button';
import '../styles/coding-profiles.css';

const CodingProfiles = ({ profiles }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const iconMap = {
    'code': Code2,
    'code-2': Code2,
    'terminal': Terminal,
    'chef-hat': Trophy,
    'swords': Trophy
  };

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
    <section id="coding-profiles" className="coding-profiles-section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title">Coding Profiles</h2>
        <div className="profiles-grid">
          {profiles.map((profile, idx) => {
            const IconComponent = iconMap[profile.icon] || Code2;
            return (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`profile-card neumorphic-card ${isVisible ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="profile-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="profile-name">{profile.name}</h3>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
