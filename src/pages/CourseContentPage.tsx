
import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { SidebarProvider } from '@/components/ui/sidebar';
import ModuleSidebar from '@/components/topics/ModuleSidebar';
import ContentViewer from '@/components/topics/ContentViewer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { topicsData } from '@/components/topics/TopicDetail';

const CourseContentPage = () => {
  const { id, moduleIndex = '0', lessonIndex = '0' } = useParams<{ 
    id: string;
    moduleIndex?: string;
    lessonIndex?: string;
  }>();
  
  const topicId = parseInt(id || '1');
  const activeModuleIndex = parseInt(moduleIndex);
  const activeLessonIndex = parseInt(lessonIndex);
  
  // Find the topic by ID
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];

  // Mock user state - in a real app, this would come from authentication
  const isAdmin = false;
  const isEnrolled = false;

  const handleSelectLesson = (newModuleIndex: number, newLessonIndex: number) => {
    // In a real app, you would use navigation here to update the URL
    // For now, we're just logging
    console.log(`Selected module ${newModuleIndex}, lesson ${newLessonIndex}`);
  };

  // Get the current lesson content
  const currentContent = 
    topic.modules[activeModuleIndex]?.lessonContents?.[activeLessonIndex] || 
    "<p>No content available for this lesson.</p>";

  return (
    <Layout>
      <div className="flex h-[calc(100vh-64px)]">
        <div className="w-[300px] border-r h-full">
          <SidebarProvider defaultOpen={true}>
            <ScrollArea className="h-full">
              <ModuleSidebar 
                modules={topic.modules}
                activeModuleIndex={activeModuleIndex}
                activeLessonIndex={activeLessonIndex}
                onSelectLesson={handleSelectLesson}
                isAdmin={isAdmin}
              />
            </ScrollArea>
          </SidebarProvider>
        </div>
        
        <div className="flex-1 overflow-auto">
          <ContentViewer 
            content={currentContent}
            isLocked={topic.modules[activeModuleIndex]?.isLocked && !isEnrolled}
            isAdmin={isAdmin}
          />
        </div>
      </div>
    </Layout>
  );
};

export default CourseContentPage;
