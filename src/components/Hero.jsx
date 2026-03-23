import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload, FiEye, FiMail } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import './Hero.css';

const Hero = ({ openCVModal }) => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="greeting" data-aos="fade-down">Hello, I'm</span>
          <h1 className="name gradient-text" data-aos="fade-right">𝑺𝒂𝒔𝒉𝒂𝒏𝒌 𝑩𝒐𝒅𝒅𝒖</h1>
          
          <div className="title-wrapper" data-aos="fade-up" data-aos-delay="200">
            <TypeAnimation
              sequence={[
                'Full Stack Developer', 2000,
                'MERN Stack Developer', 2000,
                'Problem Solver', 2000
              ]}
              wrapper="h2"
              speed={50}
              className="typing-text"
              repeat={Infinity}
            />
          </div>

          <p className="description" data-aos="fade-up" data-aos-delay="300">
            Passionate Full Stack Developer skilled in building scalable web applications using modern technologies like React, Node.js, and MongoDB.
          </p>

          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="400">
            <button onClick={openCVModal} className="btn btn-primary">
              <FiEye /> View CV
            </button>
            <a href="/cv.pdf" download="Sashank_Boddu_CV.pdf" className="btn btn-outline">
              <FiDownload /> Download CV
            </a>
            <a href="#contact" className="btn btn-outline" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
              <FiMail /> Contact Me
            </a>
          </div>

          <div className="social-links" data-aos="fade-up" data-aos-delay="500">
            <a href="https://github.com/Sashank206" target="_blank" rel="noreferrer" className="social-icon">
              <FiGithub size={24} title="GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/sashankboddu" target="_blank" rel="noreferrer" className="social-icon">
              <FiLinkedin size={24} title="LinkedIn" />
            </a>
            <a href="https://leetcode.com/u/sashank08/" target="_blank" rel="noreferrer" className="social-icon">
              <SiLeetcode size={24} title="LeetCode" />
            </a>
            <a href="https://www.hackerrank.com/profile/sashank2" target="_blank" rel="noreferrer" className="social-icon">
              <SiHackerrank size={24} title="HackerRank" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="floating-icons">
            <motion.div 
              className="float-icon react"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              ⚛️
            </motion.div>
            <motion.div 
              className="float-icon node"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              🟩
            </motion.div>
            <motion.div 
              className="float-icon db"
              animate={{ x: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              🍃
            </motion.div>
          </div>
          <div className="hero-glab glass"></div>
        </motion.div>
      </div>

      <div className="particles-bg"></div>
    </section>
  );
};

export default Hero;
