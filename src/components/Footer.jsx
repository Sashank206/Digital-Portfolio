import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-socials">
            <a href="https://github.com/Sashank206" target="_blank" rel="noreferrer" className="footer-icon">
              <FiGithub title="GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/sashankboddu" target="_blank" rel="noreferrer" className="footer-icon">
              <FiLinkedin title="LinkedIn" />
            </a>
            <a href="https://leetcode.com/u/sashank08/" target="_blank" rel="noreferrer" className="footer-icon">
              <SiLeetcode title="LeetCode" />
            </a>
            <a href="https://www.hackerrank.com/profile/sashank2" target="_blank" rel="noreferrer" className="footer-icon">
              <SiHackerrank title="HackerRank" />
            </a>
            <a href="mailto:durgaramsashank2006@gmail.com" className="footer-icon">
              <FiMail title="Email" />
            </a>
          </div>
          
          <div className="footer-text">
            <p>Built with <span className="heart">❤️</span> by Sashank Boddu</p>
            <p className="copyright">© {new Date().getFullYear()} All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
