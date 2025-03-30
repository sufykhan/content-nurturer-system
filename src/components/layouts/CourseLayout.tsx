
import React from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import ModuleSidebar from '@/components/topics/ModuleSidebar';
import LessonContent from '@/components/course/LessonContent';
import { CourseContentProps } from '@/types/course';
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator, BreadcrumbLink } from '@/components/ui/breadcrumb';

interface CourseLayoutProps extends CourseContentProps {
  showSidebar?: boolean;
  onCloseSidebar?: () => void;
}

const CourseLayout: React.FC<CourseLayoutProps> = ({
  modules,
  activeModule,
  activeLesson,
  isAdmin,
  isEnrolled,
  onSelectLesson,
  onEditContent,
  onSaveContent,
  showSidebar = true,
  onCloseSidebar
}) => {
  // Get the raw content directly from modules
  const currentContent = 
    modules[activeModule]?.lessons?.[activeLesson].content || 
    "<p>No content available for this lesson.</p>";

  const isLocked = modules[activeModule]?.isLocked && !isEnrolled;
  const isMarkdownContent = modules[activeModule]?.lessons?.[activeLesson].isMarkdownContent || false;
  
  // Calculate progress as percentage of completed lessons (for demo purposes)
  const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const progress = totalLessons > 0 ? (activeModule * modules[0].lessons.length + activeLesson + 1) / totalLessons * 100 : 0;

  return (
    <div className="min-h-[calc(100vh-400px)]">
      {showSidebar ? (
        <ResizablePanelGroup direction="horizontal" className="min-h-[calc(100vh-400px)]">
          <ResizablePanel defaultSize={25} minSize={20} maxSize={30} className="border rounded-lg overflow-hidden">
            <ScrollArea className="h-[calc(100vh-400px)]">
              <ModuleSidebar 
                modules={modules}
                activeModuleIndex={activeModule}
                activeLessonIndex={activeLesson}
                onSelectLesson={onSelectLesson}
                isAdmin={isAdmin}
                onClose={onCloseSidebar}
                progress={progress}
              />
            </ScrollArea>
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          <ResizablePanel defaultSize={75} className="border rounded-lg">
            <ScrollArea className="h-[calc(100vh-400px)]">
              <div className="p-4">
                <Breadcrumb className="mb-4">
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#">Course</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#">{modules[activeModule]?.title || 'Module'}</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink>{modules[activeModule]?.lessons[activeLesson].title || 'Lesson'}</BreadcrumbLink>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
                
                <LessonContent 
                  content={currentContent}
                  isLocked={isLocked}
                  isAdmin={isAdmin}
                  onEditContent={onEditContent}
                  onSaveContent={onSaveContent}
                  isMarkdownContent={isMarkdownContent}
                />
              </div>
            </ScrollArea>
          </ResizablePanel>
        </ResizablePanelGroup>
      ) : (
        <ScrollArea className="h-[calc(100vh-400px)] border rounded-lg">
          <div className="p-4">
            <Breadcrumb className="mb-4">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Course</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{modules[activeModule]?.title || 'Module'}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink>{modules[activeModule]?.lessons[activeLesson].title || 'Lesson'}</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <LessonContent 
              content={currentContent}
              isLocked={isLocked}
              isAdmin={isAdmin}
              onEditContent={onEditContent}
              onSaveContent={onSaveContent}
              isMarkdownContent={isMarkdownContent}
            />
          </div>
        </ScrollArea>
      )}
    </div>
  );
};

export default CourseLayout;
