
import { useState } from 'react';
import { Module } from '@/types/course';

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

  const currentContent = 
    modules[activeModuleIndex]?.lessonContents?.[activeLessonIndex] || 
    "<p>No content available for this lesson.</p>";

  const isLessonLocked = modules[activeModuleIndex]?.isLocked && !isEnrolled;
  
  const isMarkdownContent = 
    Array.isArray(modules[activeModuleIndex]?.isMarkdownContent) && 
    modules[activeModuleIndex]?.isMarkdownContent?.[activeLessonIndex] || false;

  return {
    activeModuleIndex,
    activeLessonIndex,
    currentContent,
    isLessonLocked,
    isMarkdownContent,
    handleSelectLesson
  };
}
