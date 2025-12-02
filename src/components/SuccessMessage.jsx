import React, { useEffect } from 'react';
import './SuccessMessage.css';
import { FiCheckCircle, FiX } from 'react-icons/fi';

const SuccessMessage = ({ message, onClose, autoClose = true, duration = 5000 }) => {
  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  return (
    <div className="success-message-overlay">
      <div className="success-message-container">
        <div className="success-message-content">
          <div className="success-icon-wrapper">
            <FiCheckCircle className="success-icon" />
          </div>
          <div className="success-message-text">
            <h3 className="success-title">Success!</h3>
            <p className="success-description">{message}</p>
          </div>
          <button 
            className="success-close-button"
            onClick={onClose}
            aria-label="Close success message"
          >
            <FiX />
          </button>
        </div>
        
        {/* Progress bar for auto-close */}
        {autoClose && (
          <div className="success-progress-bar">
            <div 
              className="success-progress-fill"
              style={{ animationDuration: `${duration}ms` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuccessMessage;
