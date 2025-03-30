
import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderThemeToggle from './HeaderThemeToggle';
import Footer from './Footer';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  // Check if current route is a course/editor page
  const isEditorPage = location.pathname.includes('/course/');
  // Check if current route is the homepage
  const isHomePage = location.pathname === '/' || location.pathname === '/home';
  
  return (
    <div className={`flex flex-col ${isEditorPage ? 'min-h-screen w-screen' : 'min-h-screen'} bg-black relative`}>
      <HeaderThemeToggle />
      <main className={`flex-grow ${isEditorPage ? 'w-full h-[calc(100vh-44px)]' : ''} ${isHomePage ? 'relative overflow-hidden' : ''}`}>
        {children}
      </main>
      {!isEditorPage && <Footer />}
    </div>
  );
};

export default Layout;
