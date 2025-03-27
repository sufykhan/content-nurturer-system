
import { httpClient } from '../httpClient';
import { setAuthToken } from '../config';

export type User = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'instructor' | 'student';
};

export type AuthResponse = {
  user: User;
  token: string;
};

export const userService = {
  /**
   * Login user
   */
  async login(email: string, password: string) {
    const response = await httpClient.post<AuthResponse>('/auth/login', { email, password });
    
    if (response.data?.token) {
      setAuthToken(response.data.token);
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response;
  },

  /**
   * Register user
   */
  async register(user: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    return httpClient.post<AuthResponse>('/auth/register', user);
  },

  /**
   * Logout user
   */
  logout() {
    setAuthToken(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  /**
   * Get current user
   */
  async getCurrentUser() {
    return httpClient.get<User>('/users/me');
  },

  /**
   * Get user's enrolled courses
   */
  async getEnrolledCourses() {
    return httpClient.get<number[]>('/users/enrolled-courses');
  },

  /**
   * Check if user is enrolled in a course
   */
  async isEnrolledInCourse(courseId: number) {
    return httpClient.get<{ enrolled: boolean }>(`/users/enrolled/${courseId}`);
  }
};
