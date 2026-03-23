import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import './Education.css';

const educationList = [
  {
    institution: 'Lovely Professional University',
    degree: 'B.Tech Computer Science and Engineering',
    score: 'CGPA: 7.39',
    duration: 'Aug 2023 — Present',
    location: 'Phagwara, Punjab',
  },
  {
    institution: 'Aditya Junior College',
    degree: 'Intermediate MPC',
    score: 'Percentage: 91%',
    duration: 'June 2021 — May 2023',
    location: 'Palakollu, Andhra Pradesh',
  },
  {
    institution: 'Sasi E.M High School',
    degree: 'Matriculation',
    score: 'Percentage: 97%',
    duration: 'June 2020 — May 2021',
    location: 'Palakollu, Andhra Pradesh',
  }
];

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Education</h2>

        <div className="edu-timeline">
          {educationList.map((edu, index) => (
            <motion.div
              className="edu-card glass"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              whileHover={{ scale: 1.02 }}
            >
              <div className="edu-icon">
                <FiBookOpen />
              </div>
              <div className="edu-content">
                <div className="edu-main">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <h4 className="edu-institution">{edu.institution}</h4>
                  <div className="edu-location">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    {edu.location}
                  </div>
                </div>
                <div className="edu-stats">
                  <span className="edu-duration">{edu.duration}</span>
                  <div className="edu-score">{edu.score}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
