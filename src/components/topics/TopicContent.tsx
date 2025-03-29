
import React, { useState, useEffect } from 'react';
import CourseLayout from '@/components/layouts/CourseLayout';
import { CourseContentProps } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

const TopicContent: React.FC<CourseContentProps> = (props) => {
  const [showSidebar, setShowSidebar] = useState(true);
  
  // Auto-hide sidebar on mobile screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setShowSidebar(false);
      } else {
        setShowSidebar(true);
      }
    };
    
    // Set initial state
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setShowSidebar(prev => !prev);
  };

  return (
    <div className="relative min-h-[400px]">
      {!showSidebar && (
        <Button 
          variant="outline" 
          size="icon" 
          onClick={toggleSidebar}
          className="fixed top-20 left-4 z-20 bg-background shadow-md md:absolute md:top-4"
          aria-label="Open sidebar"
        >
          <Menu className="h-4 w-4" />
        </Button>
      )}
      <CourseLayout 
        {...props} 
        showSidebar={showSidebar} 
        onCloseSidebar={() => setShowSidebar(false)} 
      />
    </div>
  );
};

export default TopicContent;
