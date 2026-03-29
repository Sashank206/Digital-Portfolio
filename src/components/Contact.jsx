import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiSend, FiLinkedin } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Get these from your EmailJS dashboard: https://dashboard.emailjs.com/
    const serviceID = 'service_8uvb4if';
    const templateID = 'template_3kzx5u2';
    const publicKey = 'a-EH-Bgw7Tm98Orgb';

    // Note: formData keys (name, email, message) must match your EmailJS template variables
    emailjs.send(serviceID, templateID, formData, publicKey)
      .then(() => {
        alert('Message sent successfully! ✨');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch((err) => {
        console.error('EmailJS Error:', err);
        alert('Oops! Failed to send the message. Please try again.');
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Get In Touch</h2>

        <div className="contact-container">
          <motion.div 
            className="contact-info glass"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <h3>Contact Information</h3>
            <p>Feel free to reach out to me for any questions or opportunities!</p>
            
            <div className="info-item">
              <div className="info-icon">
                <FiMail />
              </div>
              <div className="info-text">
                <h4>Email</h4>
                <a href="mailto:durgaramsashank2006@gmail.com">durgaramsashank2006@gmail.com</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FiPhone />
              </div>
              <div className="info-text">
                <h4>Phone</h4>
                <a href="tel:+918885771799">+91 8885771799</a>
              </div>
            </div>

      
            <div className="info-item">
              <div className="info-icon">
                <FiLinkedin />
              </div>
              <div className="info-text">
                <h4>LinkedIn</h4>
                <a href="https://www.linkedin.com/in/sashankboddu" target="_blank" rel="noopener noreferrer">sashankboddu</a>
              </div>
            </div>
          </motion.div>

          <motion.form 
            className="contact-form glass"
            data-aos="fade-left"
            data-aos-delay="400"
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                placeholder="Sashank" 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                placeholder="Sashank@example.com" 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5" 
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..." 
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary submit-btn"
              disabled={isSending}
            >
              <FiSend /> {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
