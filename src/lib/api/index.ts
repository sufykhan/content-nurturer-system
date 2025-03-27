
import { courseService } from './services/courseService';
import { userService } from './services/userService';
import { configService } from './services/configService';

export const apiService = {
  ...courseService,
  ...userService,
  ...configService
};

export type ApiResponse<T> = {
  data?: T;
  error?: string;
  status: number;
};

export type ApiConfig = {
  baseUrl: string;
  timeout: number;
  headers: Record<string, string>;
};
