import React from 'react';
import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import '../styles/footer.css';

const Footer = ({ data }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Get In Touch</h3>
          <p className="footer-text">Feel free to reach out for collaborations, opportunities, or just a friendly chat!</p>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Contact</h4>
          <div className="footer-links">
            <a href={`mailto:${data.email}`} className="footer-link">
              <Mail size={18} />
              <span>{data.email}</span>
            </a>
            <a href={`tel:${data.phone}`} className="footer-link">
              <Phone size={18} />
              <span>{data.phone}</span>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Connect</h4>
          <div className="footer-socials">
            <a href={data.github} target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Github size={24} />
            </a>
            <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${data.email}`} className="footer-social-link">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          Made with <Heart size={16} className="heart-icon" /> by {data.name.split(' ')[0]} © {currentYear}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
