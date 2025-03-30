
import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderThemeToggle from './HeaderThemeToggle';
import Footer from './Footer';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  // Check if current route is a course/editor page
  const isEditorPage = location.pathname.includes('/course/');
  
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <HeaderThemeToggle />
      <main className="flex-grow">
        {children}
      </main>
      {!isEditorPage && <Footer />}
    </div>
  );
};

export default Layout;
