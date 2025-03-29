
import React from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import ModuleSidebar from '@/components/topics/ModuleSidebar';
import LessonContent from '@/components/course/LessonContent';
import { CourseContentProps } from '@/types/course';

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
  showSidebar = true,
  onCloseSidebar
}) => {
  const currentContent = 
    modules[activeModule]?.lessonContents?.[activeLesson] || 
    "<p>No content available for this lesson.</p>";

  const isLocked = modules[activeModule]?.isLocked && !isEnrolled;

  return (
    <div className="min-h-[calc(100vh-400px)]">
      {showSidebar ? (
        <ResizablePanelGroup direction="horizontal" className="min-h-[calc(100vh-400px)]">
          <ResizablePanel defaultSize={25} minSize={20} maxSize={30} className="border rounded-lg overflow-hidden">
            <ModuleSidebar 
              modules={modules}
              activeModuleIndex={activeModule}
              activeLessonIndex={activeLesson}
              onSelectLesson={onSelectLesson}
              isAdmin={isAdmin}
              onClose={onCloseSidebar}
              isVisible={showSidebar}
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
      ) : (
        <div className="border rounded-lg overflow-auto">
          <LessonContent 
            content={currentContent}
            isLocked={isLocked}
            isAdmin={isAdmin}
            onEditContent={onEditContent}
          />
        </div>
      )}
    </div>
  );
};

export default CourseLayout;
