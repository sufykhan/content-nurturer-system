
import React from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import ModuleSidebar from './ModuleSidebar';
import ContentViewer from './ContentViewer';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';

type Module = {
  title: string;
  lessons: string[];
  lessonContents?: string[];
  isLocked?: boolean;
};

type TopicContentProps = {
  modules: Module[];
  activeModule: number;
  activeLesson: number;
  isAdmin: boolean;
  isEnrolled: boolean;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  onEditContent: () => void;
};

const TopicContent = ({ 
  modules, 
  activeModule, 
  activeLesson, 
  isAdmin, 
  isEnrolled,
  onSelectLesson,
  onEditContent 
}: TopicContentProps) => {
  const currentContent = 
    modules[activeModule]?.lessonContents?.[activeLesson] || 
    "<p>No content available for this lesson.</p>";

  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[calc(100vh-400px)]">
      <ResizablePanel defaultSize={25} minSize={20} maxSize={30} className="border rounded-lg overflow-hidden">
        <SidebarProvider defaultOpen={true}>
          <ModuleSidebar 
            modules={modules}
            activeModuleIndex={activeModule}
            activeLessonIndex={activeLesson}
            onSelectLesson={onSelectLesson}
            isAdmin={isAdmin}
          />
        </SidebarProvider>
      </ResizablePanel>
      
      <ResizableHandle withHandle />
      
      <ResizablePanel defaultSize={75} className="border rounded-lg overflow-auto">
        <ContentViewer 
          content={currentContent}
          isLocked={modules[activeModule]?.isLocked && !isEnrolled}
          isAdmin={isAdmin}
          onEditContent={onEditContent}
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default TopicContent;
