
import { useState } from 'react';
import { Module } from '@/types/course';
import { ContentServiceFactory } from '@/lib/content/contentDecorators';

export interface CourseNavigationOptions {
  initialModuleIndex?: number;
  initialLessonIndex?: number;
  isAdmin?: boolean;
  isEnrolled?: boolean;
}

export function useCourseNavigation(modules: Module[], options: CourseNavigationOptions = {}) {
  const {
    initialModuleIndex = 0,
    initialLessonIndex = 0,
    isAdmin = false,
    isEnrolled = false
  } = options;

  const [activeModuleIndex, setActiveModuleIndex] = useState(initialModuleIndex);
  const [activeLessonIndex, setActiveLessonIndex] = useState(initialLessonIndex);

  const handleSelectLesson = (moduleIndex: number, lessonIndex: number) => {
    if (modules[moduleIndex]?.isLocked && !isAdmin && !isEnrolled) {
      return;
    }
    
    setActiveModuleIndex(moduleIndex);
    setActiveLessonIndex(lessonIndex);
  };

  // Get raw content from the current lesson
  const rawContent = 
    modules[activeModuleIndex]?.lessonContents?.[activeLessonIndex] || 
    "<p>No content available for this lesson.</p>";
    
  // Determine if the content is markdown
  const isMarkdownContent = 
    modules[activeModuleIndex]?.isMarkdownContent?.[activeLessonIndex] || false;
  
  // Create the content service based on the content type
  const contentService = ContentServiceFactory.createForContentType(isMarkdownContent);
  
  // Get the rendered content
  const currentContent = contentService.render(rawContent);

  const isLessonLocked = modules[activeModuleIndex]?.isLocked && !isEnrolled;

  return {
    activeModuleIndex,
    activeLessonIndex,
    currentContent,
    rawContent,
    isMarkdownContent,
    isLessonLocked,
    handleSelectLesson
  };
}
