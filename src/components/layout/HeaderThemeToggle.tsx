
import React from 'react';
import { useLocation } from 'react-router-dom';
import ThemeToggle from '../theme/ThemeToggle';

const HeaderThemeToggle = () => {
  const location = useLocation();
  const isEditorPage = location.pathname.includes('/course/');
  
  return (
    <header className={`flex items-center justify-between p-2 ${isEditorPage ? 'bg-gray-900 text-white w-full' : ''}`}>
      <div className="flex items-center">
        {isEditorPage && (
          <h1 className="text-xl font-bold ml-4">EduNest Editor</h1>
        )}
      </div>
      <div className="ml-auto pr-4">
        <ThemeToggle />
      </div>
    </header>
  );
};

export default HeaderThemeToggle;
