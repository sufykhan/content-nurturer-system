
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

export type CreateModuleRequest = {
  title: string;
  isLocked: boolean;
  courseId: number;
};

export type CreateLessonRequest = {
  title: string;
  content?: string;
  contentType?: 'html' | 'markdown';
  moduleId: number;
  courseId: number;
};

export type UpdateModuleRequest = {
  title?: string;
  isLocked?: boolean;
};

export type UpdateLessonRequest = {
  title?: string;
  content?: string;
  contentType?: 'html' | 'markdown';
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
  },

  /**
   * Course Management (Admin only)
   */
  
  /**
   * Create a new module for a course
   */
  async createModule(moduleData: CreateModuleRequest) {
    return httpClient.post<Module>(
      `/courses/${moduleData.courseId}/modules`, 
      moduleData
    );
  },

  /**
   * Update a module
   */
  async updateModule(courseId: number, moduleId: number, data: UpdateModuleRequest) {
    return httpClient.put<Module>(
      `/courses/${courseId}/modules/${moduleId}`, 
      data
    );
  },

  /**
   * Delete a module
   */
  async deleteModule(courseId: number, moduleId: number) {
    return httpClient.delete<{ success: boolean }>(
      `/courses/${courseId}/modules/${moduleId}`
    );
  },

  /**
   * Create a new lesson for a module
   */
  async createLesson(lessonData: CreateLessonRequest) {
    return httpClient.post<Lesson>(
      `/courses/${lessonData.courseId}/modules/${lessonData.moduleId}/lessons`, 
      lessonData
    );
  },

  /**
   * Update a lesson
   */
  async updateLesson(courseId: number, moduleId: number, lessonId: number, data: UpdateLessonRequest) {
    return httpClient.put<Lesson>(
      `/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}`, 
      data
    );
  },

  /**
   * Delete a lesson
   */
  async deleteLesson(courseId: number, moduleId: number, lessonId: number) {
    return httpClient.delete<{ success: boolean }>(
      `/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}`
    );
  },

  /**
   * Reorder modules
   */
  async reorderModules(courseId: number, moduleIds: number[]) {
    return httpClient.put<{ success: boolean }>(
      `/courses/${courseId}/modules/order`,
      { moduleIds }
    );
  },

  /**
   * Reorder lessons
   */
  async reorderLessons(courseId: number, moduleId: number, lessonIds: number[]) {
    return httpClient.put<{ success: boolean }>(
      `/courses/${courseId}/modules/${moduleId}/lessons/order`,
      { lessonIds }
    );
  }
};
