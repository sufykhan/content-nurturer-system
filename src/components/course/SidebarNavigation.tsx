
import React, { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight, BookOpen, Lock } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { SidebarNavigationProps } from '@/types/course';

const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  modules,
  activeModuleIndex,
  activeLessonIndex,
  onSelectLesson,
  isAdmin = false
}) => {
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
    <ScrollArea className="h-full">
      <div className="pr-4">
        {modules.map((module, moduleIndex) => (
          <div key={moduleIndex}>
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
                  <span className="text-sm font-medium truncate max-w-[80%]">
                    Module {moduleIndex + 1}: {module.title}
                  </span>
                  {openModules.includes(moduleIndex) ? (
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200" />
                  )}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <ul className="space-y-1 pl-2">
                  {module.lessons.map((lesson, lessonIndex) => {
                    const isActive = moduleIndex === activeModuleIndex && lessonIndex === activeLessonIndex;
                    const isLocked = module.isLocked && !isAdmin;
                    
                    return (
                      <li key={lessonIndex}>
                        <Button
                          variant={isActive ? "secondary" : "ghost"}
                          onClick={() => onSelectLesson(moduleIndex, lessonIndex)}
                          className={cn(
                            "flex w-full justify-between items-center text-sm",
                            isLocked && "opacity-60 cursor-not-allowed"
                          )}
                          disabled={isLocked}
                        >
                          <div className="flex items-center gap-2 max-w-[85%]">
                            <BookOpen className="h-4 w-4 shrink-0" />
                            <span className="truncate">{lesson.title}</span>
                          </div>
                          {isLocked && <Lock className="h-3.5 w-3.5 shrink-0" />}
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
};

export default SidebarNavigation;