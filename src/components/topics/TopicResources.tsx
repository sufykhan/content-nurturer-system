
import React from 'react';

const TopicResources = () => {
  return (
    <div className="space-y-4">
      <p>Additional learning materials and resources for this topic:</p>
      <ul className="space-y-2">
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
          <span>Spring Boot Documentation</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
          <span>Sample Code Repository (GitHub)</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
          <span>Exercise Worksheets (PDF)</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
          <span>Related Articles and Research Papers</span>
        </li>
      </ul>
    </div>
  );
};

export default TopicResources;
