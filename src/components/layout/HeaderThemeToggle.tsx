
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, User, LogOut, ChevronDown } from 'lucide-react';
import ThemeToggle from '../theme/ThemeToggle';  // Changed from named import to default import
import { Button } from '@/components/ui/button';
import { 
  NavigationMenu, 
  NavigationMenuList, 
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';

const HeaderThemeToggle = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLogin = () => setIsLoggedIn(!isLoggedIn);
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex items-center h-14 px-4 mx-auto">
        <Link to="/" className="flex items-center gap-2 mr-4">
          <BookOpen className="h-6 w-6" />
          <span className="text-xl font-bold hidden sm:inline-block">EduNest</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 items-center justify-between">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link to="/" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                  isActive('/') ? "text-primary" : "text-muted-foreground"
                )}>
                  Home
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className={isActive('/topics') ? "text-primary" : "text-muted-foreground"}>
                  Topics
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4 grid gap-3">
                    <div className="grid grid-cols-2 gap-2">
                      <Link to="/topics/algorithms" className="p-2 hover:bg-accent rounded-md">Algorithms</Link>
                      <Link to="/topics/data-structures" className="p-2 hover:bg-accent rounded-md">Data Structures</Link>
                      <Link to="/topics/patterns" className="p-2 hover:bg-accent rounded-md">Patterns</Link>
                      <Link to="/topics/techniques" className="p-2 hover:bg-accent rounded-md">Techniques</Link>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <Link to="/topics" className="flex items-center text-sm text-blue-600">
                        View all topics
                        <ChevronDown className="h-4 w-4 ml-1 rotate-[-90deg]" />
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/problems" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                  isActive('/problems') ? "text-primary" : "text-muted-foreground"
                )}>
                  Problems
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/about" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                  isActive('/about') ? "text-primary" : "text-muted-foreground"
                )}>
                  About
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="hover:text-primary transition-colors">Profile</Link>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center gap-2" 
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
                className="flex items-center gap-2" 
                onClick={toggleLogin}
              >
                <User className="h-4 w-4" />
                Sign In
              </Button>
            )}
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="flex items-center justify-end flex-1 md:hidden">
          <ThemeToggle />
          <button 
            className="ml-4 p-2"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="container md:hidden">
          <nav className="flex flex-col space-y-4 py-4 px-4 border-t">
            <Link to="/" className="py-2" onClick={toggleMenu}>Home</Link>
            <Link to="/topics" className="py-2" onClick={toggleMenu}>Topics</Link>
            <Link to="/problems" className="py-2" onClick={toggleMenu}>Problems</Link>
            <Link to="/about" className="py-2" onClick={toggleMenu}>About</Link>
            
            <div className="pt-2 border-t">
              {isLoggedIn ? (
                <>
                  <Link to="/profile" className="py-2 block" onClick={toggleMenu}>Profile</Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-center mt-2" 
                    onClick={() => {toggleLogin(); toggleMenu();}}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-center" 
                  onClick={() => {toggleLogin(); toggleMenu();}}
                >
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default HeaderThemeToggle;
