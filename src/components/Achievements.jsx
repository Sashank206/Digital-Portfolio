import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiStar, FiCode, FiAward } from 'react-icons/fi';
import './Achievements.css';

const achievements = [
  {
    icon: <FiStar />,
    targetValue: 5,
    title: 'Star in C++ & Problem Solving',
    platform: 'HackerRank',
    link: 'https://www.hackerrank.com/profile/sashank2'
  },
  {
    icon: <FiCode />,
    targetValue: 150,
    prefix: '+',
    title: 'DSA Problems Solved',
    platform: 'LeetCode',
    link: 'https://leetcode.com/u/sashank08/'
  },
  {
    icon: <FiAward />,
    targetValue: 2,
    prefix: 'Round ',
    title: 'Shortlisted',
    platform: 'Code of Duty Hackathon',
    link: '#'
  }
];

const Counter = ({ target, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = target;
      if (start === end) return;

      let totalMiliseconds = duration * 1000;
      let incrementTime = (totalMiliseconds / end);

      let timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [target, duration, isInView]);

  return <span ref={ref}>{count}</span>;
};

const Achievements = () => {
  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Achievements</h2>

        <div className="achievements-grid">
          {achievements.map((ach, index) => (
            <motion.div 
              className="achievement-card glass"
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 200}
              whileHover={{ y: -5 }}
            >
              <div className="achievement-icon">
                {ach.icon}
              </div>
              <div className="achievement-number gradient-text">
                {ach.title === 'Shortlisted' ? ach.prefix : ''}
                <Counter target={ach.targetValue} />
                {ach.title !== 'Shortlisted' ? ach.prefix : ''}
              </div>
              <h3 className="achievement-title">{ach.title}</h3>
              <p className="achievement-platform">
                {ach.link && ach.link !== '#' ? (
                  <a href={ach.link} target="_blank" rel="noopener noreferrer" className="platform-link">
                    {ach.platform}
                  </a>
                ) : (
                  ach.platform
                )}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
