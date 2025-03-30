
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
import { courseService } from '@/lib/api/services/courseService';
import { Module, LessonItem } from '@/types/course';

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

  // Initialize rich text content for the first lesson and placeholders for others
  useEffect(() => {
    console.log("Initial topic data:", topic);
    
    if (topic && topic.modules.length > 0) {
      // Make a deep copy to avoid mutating the original data
      const updatedModules = [...topic.modules];
      
      updatedModules.forEach((module, moduleIndex) => {
        // Convert string lessons to LessonItem objects if needed
        if (module.lessons.length > 0 && typeof module.lessons[0] === 'string') {
          const convertedLessons = (module.lessons as unknown as string[]).map((lessonTitle, idx) => {
            let content = '';
            let isMarkdown = false;
            
            // For the first lesson of the first module, always add the rich text example
            if (moduleIndex === 0 && idx === 0) {
              content = getRichTextExample();
              isMarkdown = false;
            } else {
              // For other lessons, add placeholder content
              content = `<h2>${lessonTitle}</h2><p>Content for ${lessonTitle} will be available soon.</p>`;
              isMarkdown = false;
            }
            
            return {
              title: lessonTitle,
              content,
              isMarkdownContent: isMarkdown
            };
          });
          
          module.lessons = convertedLessons;
        }
      });
      
      // Update the topic modules with our changes
      topic.modules = updatedModules;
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
    currentContent,
    isMarkdownContent
  } = useCourseNavigation(topic.modules, {
    initialModuleIndex,
    initialLessonIndex,
    isAdmin,
    isEnrolled
  });

  useEffect(() => {
    if (contentLoaded) {
      console.log(`Active module: ${activeModuleIndex}, Active lesson: ${activeLessonIndex}`);
      console.log("Current content length:", currentContent ? currentContent.length : 0);
      
      if (!currentContent || currentContent.trim() === "") {
        toast({
          title: "Content Notice",
          description: "This lesson doesn't have content yet. Select another lesson or add content if you're an admin.",
        });
      }
    }
  }, [currentContent, contentLoaded, activeModuleIndex, activeLessonIndex]);

  const handleEnroll = () => {
    console.log(`Enrolling in course ${topicId}`);
    // In a real app, this would make an API call to enroll the user
  };

  const handleNavigateToLesson = (moduleIndex: number, lessonIndex: number) => {
    // Update the URL with new module and lesson indices
    navigate(`/course/${topicId}/${moduleIndex}/${lessonIndex}`);
  };

  const handleEditContent = () => {
    console.log("Edit content functionality initiated");
  };

  const handleSaveContent = async (newContent: string) => {
    console.log("Saving new content:", newContent ? newContent.substring(0, 100) + "..." : "No content");
    
    try {
      // In a real app, this would save to the backend
      // For now, update the local state
      if (topic && topic.modules[activeModuleIndex]) {
        const updatedModules = [...topic.modules];
        
        if (updatedModules[activeModuleIndex].lessons[activeLessonIndex]) {
          updatedModules[activeModuleIndex].lessons[activeLessonIndex].content = newContent;
        }
        
        topic.modules = updatedModules;
        
        // In a real app, we would call the API here
        // Mock API call to demonstrate how it would work
        if (process.env.NODE_ENV === 'development') {
          // Simulate API call in development
          console.log("Simulating API call to save content");
          
          setTimeout(() => {
            console.log("Content saved successfully to mock API");
          }, 500);
        } else {
          // This would be the real API call
          /* 
          await courseService.saveLessonContent(
            topicId, 
            activeModuleIndex, 
            activeLessonIndex, 
            newContent
          );
          */
        }
        
        toast({
          title: "Content Saved",
          description: "The lesson content has been saved successfully.",
        });
      }
    } catch (error) {
      console.error("Error saving content:", error);
      toast({
        title: "Error",
        description: "Failed to save the lesson content. Please try again.",
        variant: "destructive",
      });
    }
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
            onSaveContent={handleSaveContent}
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
