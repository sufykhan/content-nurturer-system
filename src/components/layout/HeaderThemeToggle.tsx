import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, User, LogOut, ChevronDown } from 'lucide-react';
import ThemeToggle from '../theme/ThemeToggle';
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
import { useTheme } from '../theme/ThemeProvider';

const HeaderThemeToggle = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLogin = () => setIsLoggedIn(!isLoggedIn);
  
  const isActive = (path: string) => location.pathname === path;
  const isDark = theme === 'dark';

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b",
      isDark 
        ? "bg-background/95 border-border backdrop-blur" 
        : "bg-background/95 border-border backdrop-blur"
    )}>
      <div className="container flex items-center h-14 px-4 mx-auto">
        <Link to="/" className={cn(
          "flex items-center gap-2 mr-4",
          isDark ? "text-primary-foreground" : "text-primary"
        )}>
          <BookOpen className="h-6 w-6" />
          <span className="text-xl font-bold hidden sm:inline-block">EduNest</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 items-center justify-between">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link to="/" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isActive('/') 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-primary"
                )}>
                  Home
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger 
                  className={cn(
                    isActive('/topics') 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  Topics
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className={cn(
                    "w-[400px] p-4 grid gap-3",
                    isDark ? "bg-popover" : "bg-background"
                  )}>
                    <div className="grid grid-cols-2 gap-2">
                      <Link to="/topics/algorithms" className={cn(
                        "p-2 rounded-md",
                        isDark ? "hover:bg-gray-800" : "hover:bg-gray-100"
                      )}>Algorithms</Link>
                      <Link to="/topics/data-structures" className={cn(
                        "p-2 rounded-md",
                        isDark ? "hover:bg-gray-800" : "hover:bg-gray-100"
                      )}>Data Structures</Link>
                      <Link to="/topics/patterns" className={cn(
                        "p-2 rounded-md",
                        isDark ? "hover:bg-gray-800" : "hover:bg-gray-100"
                      )}>Patterns</Link>
                      <Link to="/topics/techniques" className={cn(
                        "p-2 rounded-md",
                        isDark ? "hover:bg-gray-800" : "hover:bg-gray-100"
                      )}>Techniques</Link>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <Link to="/topics" className={cn(
                        "flex items-center text-sm",
                        isDark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-700"
                      )}>
                        View all topics
                        <ChevronDown className="h-4 w-4 ml-1 rotate-[-90deg]" />
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/problems" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isActive('/problems')
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}>
                  DSA
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/system-design" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isActive('/system-design')
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}>
                  System Design
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/lld" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isActive('/lld')
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}>
                  LLD
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/progress" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isActive('/progress')
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}>
                  Progress
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/about" className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isActive('/about')
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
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
                <Link to="/profile" className="text-muted-foreground hover:text-primary transition-colors">
                  Profile
                </Link>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={toggleLogin}
                  className="flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={toggleLogin}
                className="flex items-center gap-2"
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
            className={cn(
              "ml-4 p-2",
              "text-muted-foreground hover:text-primary"
            )}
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
          <nav className={cn(
            "flex flex-col space-y-4 py-4 px-4 border-t",
            isDark ? "border-border" : "border-border"
          )}>
            <Link 
              to="/" 
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link 
              to="/topics" 
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Topics
            </Link>
            <Link
              to="/problems"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              DSA
            </Link>
            <Link
              to="/system-design"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              System Design
            </Link>
            <Link
              to="/lld"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              LLD
            </Link>
            <Link
              to="/progress"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Progress
            </Link>
            <Link
              to="/submit-problem"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Submit Problem
            </Link>
            <Link
              to="/about"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              About
            </Link>
            
            <div className="pt-2 border-t border-border">
              {isLoggedIn ? (
                <>
                  <Link 
                    to="/profile" 
                    className="py-2 block text-muted-foreground hover:text-primary transition-colors"
                    onClick={toggleMenu}
                  >
                    Profile
                  </Link>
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
