
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { SidebarProvider } from '@/components/ui/sidebar';
import ModuleSidebar from '@/components/topics/ModuleSidebar';
import ContentViewer from '@/components/topics/ContentViewer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { topicsData } from '@/data/topicsData';
import OnboardingTour from '@/components/onboarding/OnboardingTour';
import HelpButton from '@/components/onboarding/HelpButton';
import { useOnboarding } from '@/hooks/useOnboarding';
import EnrollmentCTA from '@/components/topics/EnrollmentCTA';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';

const CourseContentPage = () => {
  const { id, moduleIndex = '0', lessonIndex = '0' } = useParams<{ 
    id: string;
    moduleIndex?: string;
    lessonIndex?: string;
  }>();
  
  const navigate = useNavigate();
  const topicId = parseInt(id || '1');
  const activeModuleIndex = parseInt(moduleIndex);
  const activeLessonIndex = parseInt(lessonIndex);
  
  // Onboarding functionality
  const { showOnboarding, startOnboarding, closeOnboarding } = useOnboarding();
  
  // Find the topic by ID
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];

  // Mock user state - in a real app, this would come from authentication
  const isAdmin = false;
  const isEnrolled = false;

  const handleSelectLesson = (newModuleIndex: number, newLessonIndex: number) => {
    // Update the URL with new module and lesson indices
    navigate(`/course/${topicId}/${newModuleIndex}/${newLessonIndex}`);
  };

  const handleEnroll = () => {
    console.log(`Enrolling in course ${topicId}`);
    // In a real app, this would make an API call to enroll the user
  };

  // Get the current lesson content
  const currentContent = 
    topic.modules[activeModuleIndex]?.lessonContents?.[activeLessonIndex] || 
    "<p>No content available for this lesson.</p>";

  return (
    <Layout>
      <div className="h-[calc(100vh-64px)]">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30} className="border-r h-full">
            <SidebarProvider defaultOpen={true}>
              <ScrollArea className="h-full">
                <div data-tour="sidebar">
                  <ModuleSidebar 
                    modules={topic.modules}
                    activeModuleIndex={activeModuleIndex}
                    activeLessonIndex={activeLessonIndex}
                    onSelectLesson={handleSelectLesson}
                    isAdmin={isAdmin}
                  />
                </div>
              </ScrollArea>
            </SidebarProvider>
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          <ResizablePanel defaultSize={80}>
            <div className="p-6 h-full overflow-auto" data-tour="content-viewer">
              <ContentViewer 
                content={currentContent}
                isLocked={topic.modules[activeModuleIndex]?.isLocked && !isEnrolled}
                isAdmin={isAdmin}
              />
              
              {topic.modules[activeModuleIndex]?.isLocked && !isEnrolled && (
                <div className="mt-8" data-tour="enroll-button">
                  <EnrollmentCTA onEnroll={handleEnroll} />
                </div>
              )}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      
      {/* Help button & Onboarding Tour */}
      <HelpButton onClick={startOnboarding} />
      <OnboardingTour isOpen={showOnboarding} onClose={closeOnboarding} />
    </Layout>
  );
};

export default CourseContentPage;
