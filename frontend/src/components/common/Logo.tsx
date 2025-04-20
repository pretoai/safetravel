import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  // Size mapping
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };
  
  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  };
  
  const shieldSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  
  return (
    <div className={`${className} ${sizeClasses[size]} relative`}>
      <div className="absolute inset-0 text-[#8a2be2]">
        <i className={`fas fa-compass ${textSizes[size]}`}></i>
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#20B2AA]">
        <i className={`fas fa-shield-alt ${shieldSizes[size]}`}></i>
      </div>
    </div>
  );
};

export default Logo;
