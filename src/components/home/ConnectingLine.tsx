
import React from 'react';

type ConnectingLineProps = {
  position: 'left' | 'right';
  className?: string;
};

const ConnectingLine = ({ position, className = '' }: ConnectingLineProps) => {
  return (
    <div className={`absolute h-40 ${position === 'left' ? 'left-16 sm:left-24' : 'right-16 sm:right-24'} ${className}`}>
      <div className="relative h-full w-px bg-gradient-to-b from-yellow-400 to-blue-400">
        {/* Circle dot */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-yellow-400"></div>
        {/* Connecting line */}
        <div className={`absolute top-full h-36 w-px bg-blue-400 
          ${position === 'left' ? 'left-0 transform -translate-y-1px translate-x-24 sm:translate-x-72 rotate-45' : 
          'right-0 transform -translate-y-1px -translate-x-24 sm:-translate-x-72 -rotate-45'}`}>
        </div>
      </div>
    </div>
  );
};

export default ConnectingLine;
