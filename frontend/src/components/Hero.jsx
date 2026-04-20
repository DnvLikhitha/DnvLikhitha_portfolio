import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import '../styles/hero.css';

const Hero = ({ data }) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const titles = [
    'Software Engineer',
    'AI/ML Developer',
    'Full-Stack Developer',
    'Problem Solver'
  ];

  useEffect(() => {
    const handleTyping = () => {
      const currentTitle = titles[loopNum % titles.length];
      const updatedText = isDeleting
        ? currentTitle.substring(0, displayText.length - 1)
        : currentTitle.substring(0, displayText.length + 1);

      setDisplayText(updatedText);

      if (!isDeleting && updatedText === currentTitle) {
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
  }, [displayText, isDeleting, loopNum, typingSpeed]);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-greeting">Hello, I'm</div>
          <h1 className="hero-name">{data.name}</h1>
          <div className="hero-title">
            <span className="typing-text">{displayText}</span>
            <span className="typing-cursor">|</span>
          </div>
          <p className="hero-tagline">{data.tagline}</p>
          
          <div className="hero-actions">
            <Button 
              className="neumorphic-btn primary-btn"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </Button>
            <Button 
              className="neumorphic-btn secondary-btn"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>

          <div className="hero-socials">
            <a href={data.github} target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={24} />
            </a>
            <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${data.email}`} className="social-link">
              <Mail size={24} />
            </a>
            <a href={`tel:${data.phone}`} className="social-link">
              <Phone size={24} />
            </a>
          </div>
        </div>

        <button className="scroll-indicator" onClick={scrollToNext}>
          <ChevronDown size={32} className="bounce" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
