import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">About Me</h2>
        
        <div className="about-content">
          <motion.div 
            className="about-card glass"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <div className="card-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="card-body">
              <p className="code-text">
                <span className="keyword">const</span> <span className="variable">profile</span> <span className="operator">=</span> {'{'}
              </p>
              <div className="code-indent">
                <p>
                  <span className="property">name</span>: <span className="string">'Sashank Boddu'</span>,
                </p>
                <p>
                  <span className="property">role</span>: <span className="string">'Full Stack Developer'</span>,
                </p>
                <p>
                  <span className="property">education</span>: <span className="string">'B.Tech CSE @ LPU'</span>,
                </p>
                <p>
                  <span className="property">focus</span>: <span className="string">'MERN Stack & Scalable Web Apps'</span>,
                </p>
              </div>
              <p className="code-text">{'}'};</p>
            </div>
          </motion.div>

          <div className="about-text" data-aos="fade-left" data-aos-delay="400">
            <p>
              Hello! I am a highly motivated <strong>Full Stack Developer</strong> and Computer Science Engineering student. I have a strong passion for building modern, scalable, and responsive web applications.
            </p>
            <p>
              My expertise lies in the <strong>MERN stack</strong> (MongoDB, Express.js, React.js, Node.js), and I constantly strive to write clean, maintainable code. With a solid foundation in Data Structures and Algorithms, I possess strong problem-solving skills that allow me to tackle complex technical challenges effectively.
            </p>
            <p>
              Whether I'm designing a minimal user interface or architecting a robust backend system, my goal is always to deliver an exceptional user experience while adhering to industry best practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
