import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import './Certificates.css';

const certificates = [
  {
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    link: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs117/Course/NPTEL25CS117S145870211410477890.pdf'
  },
  {
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    link: 'https://www.credly.com/badges/fbf67777-2c85-4851-ba5c-ce6175f011ba'
  },
  {
    title: 'Full Stack Developer Bootcamp',
    issuer: 'GeeksforGeeks',
    link: 'https://media.geeksforgeeks.org/courses/certificates/341cea4031f8d75b67e1f298cb04db08.pdf'
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Certificates</h2>

        <div className="certificates-grid">
          {certificates.map((cert, index) => (
            <motion.div
              className="cert-card-wrapper"
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <div className="cert-card">
                <div className="cert-front glass">
                  <FiAward className="cert-icon" />
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <span className="view-text">Hover to view</span>
                </div>
                <div className="cert-back glass">
                  <FiAward className="cert-icon-large" />
                  <h3>Certified By</h3>
                  <p>{cert.issuer}</p>
                  <button
                    className="btn btn-primary small-btn"
                    onClick={() => cert.link && window.open(cert.link, '_blank')}
                    style={{ opacity: cert.link ? 1 : 0.5, cursor: cert.link ? 'pointer' : 'not-allowed' }}
                  >
                    {cert.link ? 'View Credential' : 'Coming Soon'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
