
import { useState, useCallback, useEffect } from 'react';
import { Module, Lesson } from '@/types/course';

interface UseCourseNavigationProps {
  modules: Module[];
  initialModuleIndex?: number;
  initialLessonIndex?: number;
  isAdmin: boolean;
  isEnrolled: boolean;
}

export const useCourseNavigation = ({
  modules,
  initialModuleIndex = 0,
  initialLessonIndex = 0,
  isAdmin,
  isEnrolled
}: UseCourseNavigationProps) => {
  const [activeModuleIndex, setActiveModuleIndex] = useState(initialModuleIndex);
  const [activeLessonIndex, setActiveLessonIndex] = useState(initialLessonIndex);

  const handleSelectLesson = useCallback((moduleIndex: number, lessonIndex: number) => {
    setActiveModuleIndex(moduleIndex);
    setActiveLessonIndex(lessonIndex);
  }, []);

  const isLessonLocked = useCallback((moduleIndex: number, lessonIndex: number) => {
    const module = modules[moduleIndex];
    // Only lock content if the module is explicitly marked as locked and the user isn't an admin or enrolled
    return !!module?.isLocked && !isAdmin && !isEnrolled;
  }, [modules, isAdmin, isEnrolled]);

  useEffect(() => {
    // Only update if the initialModuleIndex or initialLessonIndex changes
    if (initialModuleIndex !== activeModuleIndex || initialLessonIndex !== activeLessonIndex) {
      handleSelectLesson(initialModuleIndex, initialLessonIndex);
    }
  }, [initialModuleIndex, initialLessonIndex, activeModuleIndex, activeLessonIndex, handleSelectLesson]);

  const currentModule = modules[activeModuleIndex];
  const currentLesson = currentModule?.lessons[activeLessonIndex];

  return {
    activeModuleIndex,
    activeLessonIndex,
    currentContent: currentLesson?.content || '',
    isMarkdownContent: currentLesson?.isMarkdownContent || false,
    handleSelectLesson,
    isLessonLocked: isLessonLocked(activeModuleIndex, activeLessonIndex)
  };
};
