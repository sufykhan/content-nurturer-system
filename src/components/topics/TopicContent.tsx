
import React from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import ModuleSidebar from './ModuleSidebar';
import ContentViewer from './ContentViewer';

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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-3 border rounded-lg overflow-hidden h-[calc(100vh-400px)]">
        <SidebarProvider defaultOpen={true}>
          <ModuleSidebar 
            modules={modules}
            activeModuleIndex={activeModule}
            activeLessonIndex={activeLesson}
            onSelectLesson={onSelectLesson}
            isAdmin={isAdmin}
          />
        </SidebarProvider>
      </div>
      
      <div className="lg:col-span-9 border rounded-lg h-[calc(100vh-400px)] overflow-auto">
        <ContentViewer 
          content={currentContent}
          isLocked={modules[activeModule]?.isLocked && !isEnrolled}
          isAdmin={isAdmin}
          onEditContent={onEditContent}
        />
      </div>
    </div>
  );
};

export default TopicContent;
