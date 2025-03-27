
import React from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton 
} from '@/components/ui/sidebar';
import { BookOpen, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

type Module = {
  title: string;
  lessons: string[];
  isLocked?: boolean;
};

type ModuleSidebarProps = {
  modules: Module[];
  activeModuleIndex: number;
  activeLessonIndex: number;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  isAdmin?: boolean;
};

const ModuleSidebar = ({ 
  modules, 
  activeModuleIndex, 
  activeLessonIndex, 
  onSelectLesson,
  isAdmin = false 
}: ModuleSidebarProps) => {
  return (
    <Sidebar>
      <SidebarContent>
        {modules.map((module, moduleIndex) => (
          <SidebarGroup key={moduleIndex}>
            <SidebarGroupContent>
              <div className="text-sm font-medium py-2">
                Module {moduleIndex + 1}: {module.title}
              </div>
              <SidebarMenu>
                {module.lessons.map((lesson, lessonIndex) => {
                  const isActive = moduleIndex === activeModuleIndex && lessonIndex === activeLessonIndex;
                  const isLocked = module.isLocked && !isAdmin;
                  
                  return (
                    <SidebarMenuItem key={lessonIndex}>
                      <SidebarMenuButton
                        isActive={isActive}
                        onClick={() => onSelectLesson(moduleIndex, lessonIndex)}
                        className={cn(
                          isLocked && "opacity-60 cursor-not-allowed",
                          "justify-between"
                        )}
                        aria-disabled={isLocked}
                      >
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4" />
                          <span>{lesson}</span>
                        </div>
                        {isLocked && <Lock className="h-3.5 w-3.5" />}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
};

export default ModuleSidebar;
