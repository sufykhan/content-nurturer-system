
import React, { useEffect } from 'react';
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

  // Mock user state - in a real app, this would come from authentication
  const isAdmin = false;
  const isEnrolled = false;

  // Add rich text example to the first lesson if it doesn't exist
  useEffect(() => {
    // This is just for demo purposes - in a real app, content would come from the API
    if (topic.modules[0] && (!topic.modules[0].lessonContents || !topic.modules[0].lessonContents[0])) {
      if (!topic.modules[0].lessonContents) {
        topic.modules[0].lessonContents = [];
      }
      topic.modules[0].lessonContents[0] = getRichTextExample();
    }
  }, [topic]);

  // Onboarding functionality
  const { showOnboarding, startOnboarding, closeOnboarding } = useOnboarding();
  
  // Use our custom hook for navigation
  const { 
    activeModuleIndex, 
    activeLessonIndex, 
    handleSelectLesson,
    isLessonLocked
  } = useCourseNavigation(topic.modules, {
    initialModuleIndex,
    initialLessonIndex,
    isAdmin,
    isEnrolled
  });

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
