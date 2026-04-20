import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { Button } from './ui/button';
import '../styles/hero.css';

const Hero = ({ data }) => {
  const [displayRole, setDisplayRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = [
    'Software Engineer',
    'AI Engineer',
    'Full-Stack Developer',
    'Problem Solver'
  ];

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[loopNum % roles.length];
      const updatedText = isDeleting
        ? currentRole.substring(0, displayRole.length - 1)
        : currentRole.substring(0, displayRole.length + 1);

      setDisplayRole(updatedText);

      if (!isDeleting && updatedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
        setTypingSpeed(100);
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(150);
      } else {
        setTypingSpeed(isDeleting ? 50 : 150);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayRole, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">Hello, I'm</div>
          <h1 className="hero-name">
            <span className="highlight">DNV Likhitha</span><br />
            Chittineedi
          </h1>
          <div className="hero-title">
            <span>{displayRole}</span>
            <span className="typing-cursor">|</span>
          </div>
          <p className="hero-tagline">
            Computer Science student at SRM University AP, passionate about building intelligent systems and solving complex problems with AI/ML.
          </p>
          
          <div className="hero-actions">
            <Button 
              className="brutalist-btn"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button 
              className="brutalist-btn secondary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>

          <div className="hero-socials">
            <a href={data.github} target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={28} />
            </a>
            <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={28} />
            </a>
            <a href={`mailto:${data.email}`} className="social-link">
              <Mail size={28} />
            </a>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="hero-img-container">
            <img 
              src="/profile-photo.jpg" 
              alt="DNV Likhitha Chittineedi" 
              className="hero-profile-img"
            />
          </div>
          <div className="hero-stats">
            <div className="hero-stats-title">Quick Stats</div>
            <div className="hero-stats-number">200+ 3+</div>
            <div className="hero-stats-title">Problems | Yrs</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
