
// Since we can't modify this file directly, let's create a HeaderThemeToggle component
// that we'll use in Layout.tsx since we can modify that one
import React from 'react';
import ThemeToggle from '../theme/ThemeToggle';

const HeaderThemeToggle = () => {
  return (
    <div className="ml-auto pr-4">
      <ThemeToggle />
    </div>
  );
};

export default HeaderThemeToggle;
