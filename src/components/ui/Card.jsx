import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div
      className={`backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '' }) => {
  return (
    <div
      className={`px-6 py-4 border-b border-white/10 text-white ${className}`}
    >
      {children}
    </div>
  );
};

const CardContent = ({ children, className = '' }) => {
  return (
    <div className={`px-6 py-4 text-gray-300 ${className}`}>
      {children}
    </div>
  );
};

// components/ui/CardFooter.jsx
const CardFooter = ({ children, className = '', py = 'py-4' }) => {
  return (
    <div className={`px-6 ${py} border-t border-white/10 bg-white/5 ${className}`}>
      {children}
    </div>
  );
};

export { Card, CardHeader, CardContent, CardFooter };
export default Card;