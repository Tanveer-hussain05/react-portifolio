import React from 'react';

const Loader = ({ fadeOut = false }) => {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black backdrop-blur-sm transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="text-center">
        {/* Gradient Spinner */}
        <div className="gradient-spinner h-16 w-16 mx-auto mb-4 flex items-center justify-center">
          <div className="bg-gray-900 rounded-full h-12 w-12"></div>
        </div>

        {/* Loading Text */}
        <p className="text-white text-lg font-medium animate-pulse">
          Loading Portfolio...
        </p>
      </div>
    </div>
  );
};

export default Loader;