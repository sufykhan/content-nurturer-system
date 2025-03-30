
import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderThemeToggle from './HeaderThemeToggle';
import Footer from './Footer';
import GlowingLights from '../effects/GlowingLights';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  // Check if current route is a course/editor page
  const isEditorPage = location.pathname.includes('/course/');
  const isHomePage = location.pathname === '/' || location.pathname === '/index';
  
  return (
    <div className={`flex flex-col ${isEditorPage ? 'min-h-screen w-screen' : 'min-h-screen'} bg-black relative overflow-hidden`}>
      {isHomePage && <GlowingLights />}
      <HeaderThemeToggle />
      <main className={`flex-grow ${isEditorPage ? 'w-full h-[calc(100vh-44px)]' : ''} relative z-10`}>
        {children}
      </main>
      {!isEditorPage && <Footer />}
    </div>
  );
};

export default Layout;
