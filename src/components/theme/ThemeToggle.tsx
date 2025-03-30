
import React from 'react';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useLocation } from 'react-router-dom';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isEditorPage = location.pathname.includes('/course/');

  return (
    <Button 
      variant="ghost" 
      size="icon" 
      onClick={toggleTheme}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme for editor`}
      className={`rounded-full w-9 h-9 ${isEditorPage ? 'text-white hover:bg-slate-700' : ''}`}
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
      <span className="sr-only">Toggle editor theme</span>
    </Button>
  );
};

export default ThemeToggle;
