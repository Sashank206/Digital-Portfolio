import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

import dissertationImg from '../assets/projects/dissertation.png';
import loomifyImg from '../assets/projects/loomify.png';

const projects = [
  {
    id: 1,
    title: 'Dissertation Management System',
    description: 'A MERN stack system for managing dissertation submissions, supervisor allocation, and progress tracking with JWT authentication and role-based access control.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Sashank206/PG-Dissertation-Management',
    live: 'https://pg-dissertation.vercel.app/',
    image: dissertationImg,
  },
  {
    id: 2,
    title: 'Loomify – Handmade Marketplace',
    description: 'Role-based marketplace platform with buyer, seller, and admin dashboards for offering, purchasing, and managing handmade crafts.',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/Sashank206/Loomify',
    live: 'https://loomify.great-site.net/',
    image: loomifyImg,
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">My Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              className="project-card glass"
              key={project.id}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay"></div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline small-btn">
                    <FiGithub /> Source Code
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary small-btn">
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
