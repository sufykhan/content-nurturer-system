
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import HeaderThemeToggle from './HeaderThemeToggle';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative">
        <Header />
        <div className="absolute right-4 top-4 z-50">
          <HeaderThemeToggle />
        </div>
      </div>
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
