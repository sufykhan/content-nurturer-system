
import { httpClient } from '../httpClient';

export type Course = {
  id: number;
  title: string;
  description: string;
  modules: Module[];
  category: string;
  students: number;
  duration: string;
  instructor: string;
  lastUpdated: string;
  image: string;
};

export type Module = {
  id: number;
  title: string;
  lessons: Lesson[];
  isLocked: boolean;
};

export type Lesson = {
  id: number;
  title: string;
  content: string;
  contentType: 'html' | 'markdown';
};

export const courseService = {
  /**
   * Get all courses
   */
  async getCourses() {
    return httpClient.get<Course[]>('/courses');
  },

  /**
   * Get course by ID
   */
  async getCourseById(id: number) {
    return httpClient.get<Course>(`/courses/${id}`);
  },

  /**
   * Get lessons for a course module
   */
  async getModuleLessons(courseId: number, moduleId: number) {
    return httpClient.get<Lesson[]>(`/courses/${courseId}/modules/${moduleId}/lessons`);
  },

  /**
   * Get specific lesson content
   */
  async getLessonContent(courseId: number, moduleId: number, lessonId: number) {
    return httpClient.get<{ content: string, contentType: 'html' | 'markdown' }>(
      `/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/content`
    );
  },

  /**
   * Enroll user in a course
   */
  async enrollUserInCourse(courseId: string) {
    return httpClient.post<{ success: boolean }>(`/courses/${courseId}/enroll`, {});
  },

  /**
   * Save lesson content (admin only)
   */
  async saveLessonContent(
    courseId: number, 
    moduleId: number, 
    lessonId: number, 
    content: string, 
    contentType: 'html' | 'markdown' = 'html'
  ) {
    return httpClient.put<{ success: boolean }>(
      `/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/content`,
      { content, contentType }
    );
  }
};
