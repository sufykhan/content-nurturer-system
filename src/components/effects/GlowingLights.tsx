
import React from 'react';

const GlowingLights = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Purple glow */}
      <div className="absolute top-1/4 -left-28 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      
      {/* Blue glow */}
      <div className="absolute top-3/4 -right-28 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] animate-float"></div>
      
      {/* Yellow/Orange glow */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-yellow-500/10 rounded-full blur-[80px] animate-float-delayed"></div>
      
      {/* Green smaller glow */}
      <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-teal-400/15 rounded-full blur-[80px] animate-pulse-slow-delayed"></div>
    </div>
  );
};

export default GlowingLights;
