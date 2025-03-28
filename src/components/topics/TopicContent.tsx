
import React from 'react';
import ModuleSidebar from './ModuleSidebar';
import ContentViewer from './ContentViewer';
import { ScrollArea } from '@/components/ui/scroll-area';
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
    <div className="h-[calc(100vh-400px)]">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={25} minSize={20} maxSize={30} className="border rounded-lg">
          <ScrollArea className="h-full">
            <ModuleSidebar 
              modules={modules}
              activeModuleIndex={activeModule}
              activeLessonIndex={activeLesson}
              onSelectLesson={onSelectLesson}
              isAdmin={isAdmin}
            />
          </ScrollArea>
        </ResizablePanel>
        
        <ResizableHandle withHandle />
        
        <ResizablePanel defaultSize={75}>
          <div className="border rounded-lg h-full overflow-auto">
            <ContentViewer 
              content={currentContent}
              isLocked={modules[activeModule]?.isLocked && !isEnrolled}
              isAdmin={isAdmin}
              onEditContent={onEditContent}
            />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};

export default TopicContent;
