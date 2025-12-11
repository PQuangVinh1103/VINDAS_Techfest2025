import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6D28D9" /> {/* Primary */}
          <stop offset="100%" stopColor="#3B82F6" /> {/* Secondary */}
        </linearGradient>
      </defs>
      
      {/* Simple Modern V Shape */}
      <path 
        d="M25 30 L50 75 L75 30" 
        stroke="url(#logo-gradient)" 
        strokeWidth="16" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};