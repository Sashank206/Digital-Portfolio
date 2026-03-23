import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import './Experience.css';

const experiences = [
  {
    role: 'Front-End Web Development Intern',
    company: 'AICTE-Edunet Foundation (IBM SkillsBuild collaboration)',
    date: 'Aug 2025 – Sep 2025',
    responsibilities: [
      'Built responsive UI components',
      'Improved UI/UX',
      'Used Git and GitHub for version control'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Experience</h2>

        <div className="timeline">
          <div className="timeline-line"></div>
          
          {experiences.map((exp, index) => (
            <motion.div 
              className="timeline-item"
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="timeline-dot">
                <FiBriefcase />
              </div>

              <motion.div className="timeline-content glass" whileHover={{ scale: 1.02 }}>
                <div className="timeline-date">{exp.date}</div>
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <ul className="timeline-responsibilities">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
