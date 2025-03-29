
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import CourseLayout from '@/components/layouts/CourseLayout';
import EnrollmentCTA from '@/components/topics/EnrollmentCTA';
import OnboardingTour from '@/components/onboarding/OnboardingTour';
import HelpButton from '@/components/onboarding/HelpButton';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useCourseNavigation } from '@/hooks/useCourseNavigation';
import { topicsData } from '@/data/topicsData';
import { getRichTextExample } from '@/lib/richTextContent';
import { toast } from "@/components/ui/use-toast";

const CourseContentPage = () => {
  const { id, moduleIndex = '0', lessonIndex = '0' } = useParams<{ 
    id: string;
    moduleIndex?: string;
    lessonIndex?: string;
  }>();
  
  const navigate = useNavigate();
  const topicId = parseInt(id || '1');
  const initialModuleIndex = parseInt(moduleIndex);
  const initialLessonIndex = parseInt(lessonIndex);
  
  // Find the topic by ID
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];
  const [contentLoaded, setContentLoaded] = useState(false);

  // Mock user state - in a real app, this would come from authentication
  const isAdmin = true; // Set to true for testing purposes
  const isEnrolled = true; // Set to true for testing purposes

  // Add rich text example to the first lesson if it doesn't exist
  useEffect(() => {
    // This is just for demo purposes - in a real app, content would come from the API
    console.log("Topic modules:", topic.modules);
    
    if (topic.modules.length > 0) {
      topic.modules.forEach((module, moduleIndex) => {
        if (!module.lessonContents) {
          module.lessonContents = [];
        }
        
        module.lessons.forEach((lesson, lessonIndex) => {
          if (!module.lessonContents[lessonIndex]) {
            // For the first lesson of the first module, add the rich text example
            if (moduleIndex === 0 && lessonIndex === 0) {
              const richTextContent = getRichTextExample();
              module.lessonContents[lessonIndex] = richTextContent;
              console.log("Added rich text example to first lesson:", richTextContent.substring(0, 100));
            } else {
              module.lessonContents[lessonIndex] = `<h2>${lesson}</h2><p>Content for ${lesson} will be available soon.</p>`;
              console.log(`Added placeholder content for ${module.title} - ${lesson}`);
            }
          }
        });
      });
    }
    
    setContentLoaded(true);
    console.log("Content loading completed");
  }, [topic]);

  // Onboarding functionality
  const { showOnboarding, startOnboarding, closeOnboarding } = useOnboarding();
  
  // Use our custom hook for navigation
  const { 
    activeModuleIndex, 
    activeLessonIndex, 
    handleSelectLesson,
    isLessonLocked,
    currentContent
  } = useCourseNavigation(topic.modules, {
    initialModuleIndex,
    initialLessonIndex,
    isAdmin,
    isEnrolled
  });

  useEffect(() => {
    console.log("Current content:", currentContent ? `${currentContent.substring(0, 100)}...` : "No content");
    
    if (contentLoaded && (!currentContent || currentContent.trim() === "<p>No content available for this lesson.</p>")) {
      toast({
        title: "Content Notice",
        description: "This lesson doesn't have content yet. Select another lesson or add content if you're an admin.",
      });
    }
  }, [currentContent, contentLoaded]);

  const handleEnroll = () => {
    console.log(`Enrolling in course ${topicId}`);
    // In a real app, this would make an API call to enroll the user
  };

  const handleNavigateToLesson = (moduleIndex: number, lessonIndex: number) => {
    // Update the URL with new module and lesson indices
    navigate(`/course/${topicId}/${moduleIndex}/${lessonIndex}`);
  };

  const handleEditContent = () => {
    console.log("Edit content functionality would go here");
    toast({
      title: "Edit Content",
      description: "Content editing feature will be implemented soon.",
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div data-tour="content-viewer">
          <CourseLayout
            modules={topic.modules}
            activeModule={activeModuleIndex}
            activeLesson={activeLessonIndex}
            isAdmin={isAdmin}
            isEnrolled={isEnrolled}
            onSelectLesson={(moduleIndex, lessonIndex) => {
              handleSelectLesson(moduleIndex, lessonIndex);
              handleNavigateToLesson(moduleIndex, lessonIndex);
            }}
            onEditContent={handleEditContent}
          />
          
          {isLessonLocked && (
            <div className="mt-8" data-tour="enroll-button">
              <EnrollmentCTA onEnroll={handleEnroll} />
            </div>
          )}
        </div>
      </div>
      
      {/* Help button & Onboarding Tour */}
      <HelpButton onClick={startOnboarding} />
      <OnboardingTour isOpen={showOnboarding} onClose={closeOnboarding} />
    </Layout>
  );
};

export default CourseContentPage;
