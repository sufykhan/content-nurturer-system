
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
import { Module } from '@/types/course';
import { useAuth } from '@/contexts/AuthContext';

const CourseContentPage = () => {
  const { id, moduleIndex = '0', lessonIndex = '0' } = useParams<{ 
    id: string;
    moduleIndex?: string;
    lessonIndex?: string;
  }>();
  
  const navigate = useNavigate();
  const topicId = id || '1';
  const initialModuleIndex = parseInt(moduleIndex);
  const initialLessonIndex = parseInt(lessonIndex);
  
  const [topic, setTopic] = useState(topicsData.find(t => t.id === topicId) || topicsData[0]);
  const [contentLoaded, setContentLoaded] = useState(false);
  const { isAuthenticated, hasRole } = useAuth();
  const isAdmin = hasRole('admin');
  const isEnrolled = isAuthenticated;

  useEffect(() => {
    console.log("Initial topic data:", topic);
    
    if (topic && topic.modules.length > 0) {
      const updatedModules = [...topic.modules];
      
      updatedModules.forEach((module: Module, moduleIndex) => {
        if (!module.lessons) {
          module.lessons = [];
        }
        
        module.lessons.forEach((lesson, lessonIndex) => {
          if (moduleIndex === 0 && lessonIndex === 0) {
            const richTextContent = getRichTextExample();
            module.lessons[lessonIndex].content = richTextContent;
            module.lessons[lessonIndex].isMarkdownContent = false;
            console.log("Rich text example length:", richTextContent.length);
            console.log("Rich text example preview:", richTextContent.substring(0, 100) + "...");
          } 
          else if (!module.lessons[lessonIndex]?.content?.length) {
            module.lessons[lessonIndex].content = `<h2>${lesson.title}</h2><p>Content for ${lesson.title} will be available soon.</p>`;
            module.lessons[lessonIndex].isMarkdownContent = false;
          }
        });
      });
      
      setTopic({...topic, modules: updatedModules});
    }
    
    setContentLoaded(true);
    console.log("Content loading completed");
  }, []);

  const { showOnboarding, startOnboarding, closeOnboarding } = useOnboarding();
  
  const { 
    activeModuleIndex, 
    activeLessonIndex, 
    handleSelectLesson,
    isLessonLocked,
    currentContent
  } = useCourseNavigation({
    modules: topic.modules,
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
    toast({
      title: "Enrollment Successful",
      description: "You have successfully enrolled in this course.",
    });
  };

  const handleNavigateToLesson = (moduleIndex: number, lessonIndex: number) => {
    navigate(`/course/${topicId}/${moduleIndex}/${lessonIndex}`);
  };

  const handleEditContent = () => {
    console.log("Edit content functionality initiated");
  };

  const handleSaveContent = async (newContent: string) => {
    console.log("Saving new content:", newContent ? newContent.substring(0, 100) + "..." : "No content");
    
    try {
      if (topic && topic.modules[activeModuleIndex]) {
        const updatedModules = [...topic.modules];
        const currentModule = updatedModules[activeModuleIndex] as Module;
        
        if (!currentModule.lessons?.length) {
          currentModule.lessons = [];
        }
        
        currentModule.lessons[activeLessonIndex].content = newContent;
        
        if (!currentModule.lessons[activeLessonIndex].isMarkdownContent) {
          currentModule.lessons[activeLessonIndex].isMarkdownContent = false;
        }
        
        setTopic({...topic, modules: updatedModules});
        
        if (process.env.NODE_ENV === 'development') {
          console.log("Simulating API call to save content");
          
          setTimeout(() => {
            console.log("Content saved successfully to mock API");
          }, 500);
        } else {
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

  const handleUpdateModule = async (moduleId: string, updates: {title?: string; description?: string}) => {
    try {
      const updatedModules = [...topic.modules];
      const moduleIndex = updatedModules.findIndex(m => m.id === moduleId);
      
      if (moduleIndex !== -1) {
        updatedModules[moduleIndex] = {
          ...updatedModules[moduleIndex],
          title: updates.title || updatedModules[moduleIndex].title,
          description: updates.description
        };
        
        setTopic({...topic, modules: updatedModules});
        
        // In a real application, you would call an API here
        console.log("Module updated:", {moduleId, updates});
        
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error updating module:", error);
      toast({
        title: "Error",
        description: "Failed to update module details. Please try again.",
        variant: "destructive",
      });
      return false;
    }
  };

  const getCourseFee = () => {
    const courseFees = {
      '1': 499,
      '2': 999,
      '3': 1499,
      'default': 799
    };
    
    return courseFees[topicId as keyof typeof courseFees] || courseFees.default;
  };

  return (
    <Layout>
      <div className="container-fluid p-0 w-full h-full">
        <div data-tour="content-viewer" className="w-full h-full">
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
            onUpdateModule={handleUpdateModule}
          />
          
          {isLessonLocked && (
            <div className="mt-8" data-tour="enroll-button">
              <EnrollmentCTA 
                onEnroll={handleEnroll} 
                courseFee={getCourseFee()}
                courseId={topicId}
              />
            </div>
          )}
        </div>
      </div>
      
      <HelpButton onClick={startOnboarding} />
      <OnboardingTour isOpen={showOnboarding} onClose={closeOnboarding} />
    </Layout>
  );
};

export default CourseContentPage;
