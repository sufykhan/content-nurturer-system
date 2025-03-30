
import React from 'react';
import { SidebarNavigationProps } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Lock, CheckCircle } from 'lucide-react';

const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  modules,
  activeModuleIndex,
  activeLessonIndex,
  onSelectLesson,
  isAdmin = false,
  onClose
}) => {
  return (
    <div className="h-full overflow-auto bg-white dark:bg-black">
      <Accordion
        type="multiple"
        defaultValue={[`module-${activeModuleIndex}`]}
        className="w-full"
      >
        {modules.map((module, moduleIndex) => (
          <AccordionItem 
            key={`module-${moduleIndex}`} 
            value={`module-${moduleIndex}`}
          >
            <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-slate-100 dark:hover:bg-slate-900">
              <div className="flex items-center justify-between w-full text-left">
                <span className="font-medium truncate">{module.title}</span>
                {module.isLocked && !isAdmin && (
                  <Lock className="h-4 w-4 text-muted-foreground ml-2 flex-shrink-0" />
                )}
              </div>
            </AccordionTrigger>
            
            <AccordionContent>
              <div className="py-1 pl-2">
                {module.lessons.map((lesson, lessonIndex) => (
                  <Button
                    key={`lesson-${moduleIndex}-${lessonIndex}`}
                    variant={
                      moduleIndex === activeModuleIndex && 
                      lessonIndex === activeLessonIndex
                        ? "default"
                        : "ghost"
                    }
                    size="sm"
                    className={`w-full justify-start text-left mb-1 ${
                      moduleIndex === activeModuleIndex && 
                      lessonIndex === activeLessonIndex
                        ? ""
                        : "text-muted-foreground"
                    }`}
                    onClick={() => onSelectLesson(moduleIndex, lessonIndex)}
                    disabled={module.isLocked && !isAdmin}
                  >
                    <div className="flex items-center w-full truncate">
                      <span className="w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                        {module.isLocked && !isAdmin ? (
                          <Lock className="h-3 w-3" />
                        ) : (
                          <CheckCircle className="h-3 w-3" />
                        )}
                      </span>
                      <span className="truncate">{lesson.title}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default SidebarNavigation;
