import React from 'react';
 import { Link } from 'react-router-dom';
 import { User, BookOpen, LogOut, Menu, X } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useState } from 'react';
 
 const Header = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [isLoggedIn, setIsLoggedIn] = useState(false);
   
   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
   
   // Temporary login toggle for demonstration
   const toggleLogin = () => setIsLoggedIn(!isLoggedIn);
 
   return (
     <header className="bg-primary text-white shadow-md">
       <div className="container mx-auto px-4 py-3">
         <div className="flex justify-between items-center">
           <Link to="/" className="flex items-center gap-2">
             <BookOpen className="h-6 w-6" />
             <span className="text-xl font-bold">EduNest</span>
           </Link>
           
           {/* Desktop Navigation */}
           <nav className="hidden md:flex items-center gap-6">
             <Link to="/" className="hover:text-blue-200 transition-colors">Home</Link>
             <Link to="/topics" className="hover:text-blue-200 transition-colors">Topics</Link>
             <Link to="/about" className="hover:text-blue-200 transition-colors">About</Link>
             {isLoggedIn ? (
               <div className="flex items-center gap-4">
                 <Link to="/dashboard" className="hover:text-blue-200 transition-colors">Dashboard</Link>
                 <Button 
                   variant="outline" 
                   size="sm" 
                   className="flex items-center gap-2 text-white border-white hover:bg-white/20" 
                   onClick={toggleLogin}
                 >
                   <LogOut className="h-4 w-4" />
                   Sign Out
                 </Button>
               </div>
             ) : (
               <Button 
                 variant="outline" 
                 size="sm" 
                 className="flex items-center gap-2 text-white border-white hover:bg-white/20" 
                 onClick={toggleLogin}
               >
                 <User className="h-4 w-4" />
                 Sign In
               </Button>
             )}
           </nav>
           
           {/* Mobile Menu Button */}
           <button 
             className="md:hidden text-white"
             onClick={toggleMenu}
             aria-label="Toggle menu"
           >
             {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
           </button>
         </div>
         
         {/* Mobile Navigation */}
         {isMenuOpen && (
           <nav className="md:hidden py-4 flex flex-col gap-4">
             <Link to="/" className="hover:text-blue-200 transition-colors py-2" onClick={toggleMenu}>Home</Link>
             <Link to="/topics" className="hover:text-blue-200 transition-colors py-2" onClick={toggleMenu}>Topics</Link>
             <Link to="/about" className="hover:text-blue-200 transition-colors py-2" onClick={toggleMenu}>About</Link>
             {isLoggedIn ? (
               <>
                 <Link to="/dashboard" className="hover:text-blue-200 transition-colors py-2" onClick={toggleMenu}>Dashboard</Link>
                 <Button 
                   variant="outline" 
                   size="sm" 
                   className="flex items-center gap-2 text-white border-white hover:bg-white/20 w-full justify-center" 
                   onClick={() => {toggleLogin(); toggleMenu();}}
                 >
                   <LogOut className="h-4 w-4" />
                   Sign Out
                 </Button>
               </>
             ) : (
               <Button 
                 variant="outline" 
                 size="sm" 
                 className="flex items-center gap-2 text-white border-white hover:bg-white/20 w-full justify-center" 
                 onClick={() => {toggleLogin(); toggleMenu();}}
               >
                 <User className="h-4 w-4" />
                 Sign In
               </Button>
             )}
           </nav>
         )}
       </div>
     </header>
   );
 };
 
 export default Header;