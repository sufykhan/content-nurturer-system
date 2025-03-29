
import React from 'react';
import SidebarNavigation from '@/components/course/SidebarNavigation';
import { SidebarNavigationProps } from '@/types/course';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

interface ModuleSidebarProps extends SidebarNavigationProps {
  onClose?: () => void;
  isVisible?: boolean;
}

const ModuleSidebar: React.FC<ModuleSidebarProps> = ({ onClose, isVisible = true, ...props }) => {
  if (!isVisible) return null;
  
  return (
    <div className="relative">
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
      <SidebarNavigation {...props} />
    </div>
  );
};

export default ModuleSidebar;
