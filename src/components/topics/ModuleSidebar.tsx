
import React, { useState } from 'react';
import SidebarNavigation from '@/components/course/SidebarNavigation';
import { SidebarNavigationProps } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Search } from 'lucide-react';

interface ModuleSidebarProps extends SidebarNavigationProps {
  onClose?: () => void;
  isVisible?: boolean;
  progress?: number;
}

const ModuleSidebar: React.FC<ModuleSidebarProps> = ({
  onClose,
  isVisible = true,
  progress = 0,
  modules,
  ...props
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  if (!isVisible) return null;
  
  // Filter modules and lessons based on search query
  const filteredModules = searchQuery 
    ? modules.map(module => ({
        ...module,
        lessons: module.lessons.filter(lesson => 
          lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(module => 
        module.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        module.lessons.length > 0
      )
    : modules;
  
  return (
    <div className="relative flex flex-col h-full">
      {onClose && (
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onClose} 
          className="absolute top-2 right-2 z-10 md:flex"
          aria-label="Close sidebar"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      )}
      
      <div className="p-2 space-y-2">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search modules & lessons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Course progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>
      
      <div className="flex-grow overflow-auto">
        <SidebarNavigation 
          modules={filteredModules} 
          {...props} 
        />
      </div>
    </div>
  );
};

export default ModuleSidebar;
