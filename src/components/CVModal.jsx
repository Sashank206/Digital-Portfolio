import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload } from 'react-icons/fi';
import './CVModal.css';

const CVModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div 
            className="modal-container glass"
            initial={{ opacity: 0, scale: 0.8, x: "-50%", y: "-40%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.8, x: "-50%", y: "-40%" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="modal-header">
              <h3>Resume Preview</h3>
              <div className="modal-actions">
                <a href="/cv.pdf" download="Sashank_Boddu_CV.pdf" className="btn btn-primary small-btn">
                  <FiDownload /> Download
                </a>
                <button className="close-btn" onClick={onClose}>
                  <FiX />
                </button>
              </div>
            </div>
            <div className="modal-body">
              <iframe 
                src="/cv.pdf" 
                title="Resume PDF"
                className="pdf-viewer"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CVModal;
