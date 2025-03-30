
import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderThemeToggle from './HeaderThemeToggle';
import Footer from './Footer';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  // Check if current route is a course/editor page
  const isEditorPage = location.pathname.includes('/course/');
  
  return (
    <div className={`flex flex-col min-h-screen ${isEditorPage ? 'bg-slate-800 dark:bg-slate-900' : 'bg-white'}`}>
      <header className={`${isEditorPage ? 'sticky top-0 z-50 border-b border-slate-700' : ''}`}>
        <HeaderThemeToggle />
      </header>
      <main className={`flex-grow ${isEditorPage ? 'overflow-auto' : ''}`}>
        {children}
      </main>
      {!isEditorPage && <Footer />}
    </div>
  );
};

export default Layout;
