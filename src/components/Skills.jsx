import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiC, SiCplusplus, SiPython, SiJavascript,
  SiHtml5, SiCss, SiTailwindcss, SiReact, 
  SiNodedotjs, SiExpress, SiPhp, SiLaravel,
  SiMongodb, SiMysql, 
  SiGit, SiGithub, SiPostman
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiUsers, FiMessageSquare, FiZap, FiClock, FiShield } from 'react-icons/fi';
import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'C', icon: <SiC color="#A8B9CC" /> },
      { name: 'C++', icon: <SiCplusplus color="#00599C" /> },
      { name: 'Java', icon: <FaJava color="#E76F00" /> },
      { name: 'Python', icon: <SiPython color="#3776AB" /> },
      { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
    ]
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: <SiHtml5 color="#E34F26" /> },
      { name: 'CSS', icon: <SiCss color="#1572B6" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss color="#06B6D4" /> },
      { name: 'React.js', icon: <SiReact color="#61DAFB" /> },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs color="#339933" /> },
      { name: 'Express.js', icon: <SiExpress color="#000000" /> },
      { name: 'PHP', icon: <SiPhp color="#777BB4" /> },
      { name: 'Laravel', icon: <SiLaravel color="#FF2D20" /> },
    ]
  },
  {
    title: 'Databases & Tools',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb color="#47A248" /> },
      { name: 'MySQL', icon: <SiMysql color="#4479A1" /> },
      { name: 'Git', icon: <SiGit color="#F05032" /> },
      { name: 'GitHub', icon: <SiGithub color="#181717" /> },
      { name: 'Postman', icon: <SiPostman color="#FF6C37" /> },
    ]
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Teamwork', icon: <FiUsers color="#3b82f6" /> },
      { name: 'Communication', icon: <FiMessageSquare color="#10b981" /> },
      { name: 'Problem Solving', icon: <FiZap color="#f59e0b" /> },
      { name: 'Time Mgmt', icon: <FiClock color="#ef4444" /> },
      { name: 'Leadership', icon: <FiShield color="#8b5cf6" /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">My Skills</h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div 
              className="skill-category glass"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              whileHover={{ scale: 1.03 }}
            >
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div className="skill-item" key={idx}>
                    <motion.div 
                      className="skill-icon"
                      whileHover={{ y: -5, scale: 1.1 }}
                    >
                      {skill.icon}
                    </motion.div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
