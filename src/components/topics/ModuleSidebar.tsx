
import React from 'react';
import SidebarNavigation from '@/components/course/SidebarNavigation';
import { SidebarNavigationProps } from '@/types/course';

const ModuleSidebar: React.FC<SidebarNavigationProps> = (props) => {
  return <SidebarNavigation {...props} />;
};

export default ModuleSidebar;
