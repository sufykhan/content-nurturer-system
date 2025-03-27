
import { API_CONFIG } from './config';
import type { ApiResponse } from './index';

/**
 * Generic HTTP client for making API requests
 */
export const httpClient = {
  /**
   * Make a GET request
   */
  async get<T>(url: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
    try {
      const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
      const fullUrl = `${API_CONFIG.baseUrl}${url}${queryString}`;
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
      
      const response = await fetch(fullUrl, {
        method: 'GET',
        headers: API_CONFIG.headers,
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      const data = await response.json();
      return { data, status: response.status };
    } catch (error) {
      return handleError<T>(error);
    }
  },

  /**
   * Make a POST request
   */
  async post<T>(url: string, body: any): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
      
      const response = await fetch(`${API_CONFIG.baseUrl}${url}`, {
        method: 'POST',
        headers: API_CONFIG.headers,
        signal: controller.signal,
        body: JSON.stringify(body),
      });
      
      clearTimeout(timeoutId);
      
      const data = await response.json();
      return { data, status: response.status };
    } catch (error) {
      return handleError<T>(error);
    }
  },

  /**
   * Make a PUT request
   */
  async put<T>(url: string, body: any): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
      
      const response = await fetch(`${API_CONFIG.baseUrl}${url}`, {
        method: 'PUT',
        headers: API_CONFIG.headers,
        signal: controller.signal,
        body: JSON.stringify(body),
      });
      
      clearTimeout(timeoutId);
      
      const data = await response.json();
      return { data, status: response.status };
    } catch (error) {
      return handleError<T>(error);
    }
  },

  /**
   * Make a DELETE request
   */
  async delete<T>(url: string): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
      
      const response = await fetch(`${API_CONFIG.baseUrl}${url}`, {
        method: 'DELETE',
        headers: API_CONFIG.headers,
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      const data = await response.json();
      return { data, status: response.status };
    } catch (error) {
      return handleError<T>(error);
    }
  }
};

/**
 * Handle API errors
 */
function handleError<T>(error: any): ApiResponse<T> {
  if (error.name === 'AbortError') {
    return { error: 'Request timeout', status: 408 };
  }
  
  console.error('API Error:', error);
  return { error: error.message || 'Unknown error occurred', status: 500 };
}
