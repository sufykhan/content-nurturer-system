
import React, { useState } from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarTrigger 
} from '@/components/ui/sidebar';
import { BookOpen, Lock, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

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
  const [openModules, setOpenModules] = useState<number[]>([0]); // Default Module 1 is open

  const toggleModule = (moduleIndex: number) => {
    setOpenModules(prev => {
      // If the module is already open, close it
      if (prev.includes(moduleIndex)) {
        return prev.filter(idx => idx !== moduleIndex);
      }
      // Otherwise, close all other modules and open this one
      return [moduleIndex];
    });
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="flex justify-end p-2">
          <SidebarTrigger />
        </div>
        <ScrollArea className="h-[calc(100vh-100px)]">
          <div className="pr-4">
            {modules.map((module, moduleIndex) => (
              <SidebarGroup key={moduleIndex}>
                <SidebarGroupContent>
                  <Collapsible 
                    open={openModules.includes(moduleIndex)}
                    onOpenChange={(open) => {
                      if (open) {
                        toggleModule(moduleIndex);
                      } else {
                        setOpenModules(prev => prev.filter(idx => idx !== moduleIndex));
                      }
                    }}
                    className="w-full"
                  >
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="ghost" 
                        className="flex w-full justify-between items-center py-2 px-1 hover:bg-accent"
                        data-tour={moduleIndex === 0 ? "module-toggle" : undefined}
                      >
                        <span className="text-sm font-medium truncate">Module {moduleIndex + 1}: {module.title}</span>
                        {openModules.includes(moduleIndex) ? (
                          <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                        ) : (
                          <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200" />
                        )}
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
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
                                tooltip={lesson}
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
                    </CollapsibleContent>
                  </Collapsible>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </div>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
};

export default ModuleSidebar;
