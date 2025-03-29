
import React from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import SidebarNavigation from '@/components/course/SidebarNavigation';
import LessonContent from '@/components/course/LessonContent';
import { CourseContentProps } from '@/types/course';

const CourseLayout: React.FC<CourseContentProps> = ({
  modules,
  activeModule,
  activeLesson,
  isAdmin,
  isEnrolled,
  onSelectLesson,
  onEditContent
}) => {
  const currentContent = 
    modules[activeModule]?.lessonContents?.[activeLesson] || 
    "<p>No content available for this lesson.</p>";

  const isLocked = modules[activeModule]?.isLocked && !isEnrolled;

  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[calc(100vh-400px)]">
      <ResizablePanel defaultSize={25} minSize={20} maxSize={30} className="border rounded-lg overflow-hidden">
        <SidebarNavigation 
          modules={modules}
          activeModuleIndex={activeModule}
          activeLessonIndex={activeLesson}
          onSelectLesson={onSelectLesson}
          isAdmin={isAdmin}
        />
      </ResizablePanel>
      
      <ResizableHandle withHandle />
      
      <ResizablePanel defaultSize={75} className="border rounded-lg overflow-auto">
        <LessonContent 
          content={currentContent}
          isLocked={isLocked}
          isAdmin={isAdmin}
          onEditContent={onEditContent}
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default CourseLayout;
