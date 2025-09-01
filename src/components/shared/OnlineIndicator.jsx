import React from 'react';

const OnlineIndicator = ({ isOnline = false, size = 'sm' }) => {
  const getSizeClasses = (size) => {
    switch (size) {
      case 'xs':
        return 'w-2 h-2';
      case 'sm':
        return 'w-3 h-3';
      case 'md':
        return 'w-4 h-4';
      case 'lg':
        return 'w-5 h-5';
      default:
        return 'w-3 h-3';
    }
  };

  const sizeClasses = getSizeClasses(size);

  return (
    <div className={`relative ${sizeClasses}`}>
      <div className={`absolute inset-0 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
      {isOnline && (
        <div className={`absolute inset-0 rounded-full bg-green-500 animate-ping ${sizeClasses}`}></div>
      )}
    </div>
  );
};

export default OnlineIndicator;
