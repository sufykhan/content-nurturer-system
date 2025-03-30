
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    // Check for saved editor theme preference
    const savedTheme = localStorage.getItem('editorTheme') as Theme | null;
    
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Use dark as default for editor
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    // We no longer apply theme to document.documentElement
    // Instead, we'll apply it to specific editor elements using CSS classes
    
    // Save theme preference for editor only
    localStorage.setItem('editorTheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
};
