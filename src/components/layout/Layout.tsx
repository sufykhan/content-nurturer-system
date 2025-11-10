
import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderThemeToggle from './HeaderThemeToggle';
import Footer from './Footer';
import { FloatingCTA } from '@/components/engagement/FloatingCTA';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  // Check if current route is a course/editor page
  const isEditorPage = location.pathname.includes('/course/');

  return (
    <div className={`flex flex-col ${isEditorPage ? 'min-h-screen w-screen' : 'min-h-screen'} bg-white`}>
      <HeaderThemeToggle />
      <main className={`flex-grow ${isEditorPage ? 'w-full h-[calc(100vh-44px)]' : ''}`}>
        {children}
      </main>
      {!isEditorPage && <Footer />}
      {!isEditorPage && <FloatingCTA />}
    </div>
  );
};

export default Layout;
