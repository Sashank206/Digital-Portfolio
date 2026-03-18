import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import './Education.css';

const educationList = [
  {
    institution: 'Lovely Professional University',
    degree: 'B.Tech Computer Science and Engineering',
    score: 'CGPA: 7.39',
  },
  {
    institution: 'Aditya Junior College',
    degree: 'Intermediate MPC',
    score: 'Percentage: 91%',
  },
  {
    institution: 'Sasi E.M High School',
    degree: 'Matriculation',
    score: 'Percentage: 97%',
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
                <h3 className="edu-degree">{edu.degree}</h3>
                <h4 className="edu-institution">{edu.institution}</h4>
                <div className="edu-score">{edu.score}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
