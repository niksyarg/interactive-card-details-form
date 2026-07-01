import React from 'react';

const SuccessState = ({ onContinue }) => {
  return (
    <div className="success-state">
      <div className="success-icon-wrapper">
        <svg width="80" height="80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="40" fill="url(#gradient)" />
          <path d="M28 39.92 36.08 48l16-16" stroke="#fff" strokeWidth="3" />
          <defs>
            <linearGradient id="gradient" x1="0" y1="0" x2="115" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6348FE" />
              <stop offset="1" stopColor="#610595" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <h1 className="success-title">THANK YOU!</h1>
      <p className="success-message">We've added your card details</p>
      <button onClick={onContinue} className="btn-submit">Continue</button>
    </div>
  );
};

export default SuccessState;