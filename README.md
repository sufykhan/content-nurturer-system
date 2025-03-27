
# Learning Platform

A modern learning platform built with React and TypeScript.

## API Contracts

The application uses a RESTful API for communication between the frontend and backend. Below are the API endpoints and their expected request/response formats.

### Authentication

#### Login
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```
- **Response**:
  ```json
  {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "student"
    },
    "token": "jwt_token_here"
  }
  ```

#### Register
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "email": "newuser@example.com",
    "password": "securepassword",
    "firstName": "Jane",
    "lastName": "Smith"
  }
  ```
- **Response**: Same as login response

### Courses

#### Get All Courses
- **URL**: `/api/courses`
- **Method**: `GET`
- **Response**:
  ```json
  [
    {
      "id": 1,
      "title": "Introduction to React",
      "description": "Learn the basics of React",
      "category": "Web Development",
      "students": 1245,
      "duration": "4 weeks",
      "instructor": "John Smith",
      "lastUpdated": "2023-11-15",
      "image": "https://example.com/image.jpg"
    },
    // More courses...
  ]
  ```

#### Get Course by ID
- **URL**: `/api/courses/:id`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "id": 1,
    "title": "Introduction to React",
    "description": "Learn the basics of React",
    "category": "Web Development",
    "students": 1245,
    "duration": "4 weeks",
    "instructor": "John Smith",
    "lastUpdated": "2023-11-15",
    "image": "https://example.com/image.jpg",
    "modules": [
      {
        "id": 1,
        "title": "Getting Started with React",
        "isLocked": false,
        "lessons": [
          {
            "id": 1,
            "title": "Introduction to React"
          },
          // More lessons...
        ]
      },
      // More modules...
    ]
  }
  ```

#### Get Module Lessons
- **URL**: `/api/courses/:courseId/modules/:moduleId/lessons`
- **Method**: `GET`
- **Response**:
  ```json
  [
    {
      "id": 1,
      "title": "Introduction to React"
    },
    {
      "id": 2,
      "title": "Setting Up Development Environment"
    },
    // More lessons...
  ]
  ```

#### Get Lesson Content
- **URL**: `/api/courses/:courseId/modules/:moduleId/lessons/:lessonId/content`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "content": "<h1>Lesson Content</h1><p>This is the lesson content in HTML format.</p><pre><code>// Example code</code></pre>"
  }
  ```

#### Enroll in Course
- **URL**: `/api/courses/:courseId/enroll`
- **Method**: `POST`
- **Headers**: Authorization token required
- **Response**:
  ```json
  {
    "success": true
  }
  ```

#### Update Lesson Content (Admin only)
- **URL**: `/api/courses/:courseId/modules/:moduleId/lessons/:lessonId/content`
- **Method**: `PUT`
- **Headers**: Authorization token required
- **Request Body**:
  ```json
  {
    "content": "<h1>Updated Content</h1><p>This is the updated lesson content.</p>"
  }
  ```
- **Response**:
  ```json
  {
    "success": true
  }
  ```

### User

#### Get Current User
- **URL**: `/api/users/me`
- **Method**: `GET`
- **Headers**: Authorization token required
- **Response**:
  ```json
  {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "student"
  }
  ```

#### Get Enrolled Courses
- **URL**: `/api/users/enrolled-courses`
- **Method**: `GET`
- **Headers**: Authorization token required
- **Response**:
  ```json
  {
    "courses": [1, 2, 3]
  }
  ```

#### Check Enrollment Status
- **URL**: `/api/users/enrolled/:courseId`
- **Method**: `GET`
- **Headers**: Authorization token required
- **Response**:
  ```json
  {
    "enrolled": true
  }
  ```

### App Configuration

#### Get App Config
- **URL**: `/api/config`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "features": {
      "enabledFeatures": ["comments", "certificates"],
      "courseCommentsEnabled": true,
      "certificatesEnabled": true
    },
    "ui": {
      "primaryColor": "#3b82f6",
      "logoUrl": "https://example.com/logo.png",
      "platformName": "Learning Platform"
    }
  }
  ```

## Component Architecture

The application follows a modular component architecture for better maintainability and reusability:

- **Layout**: Contains the overall layout components
- **UI**: Contains shared UI components
- **Topics**: Contains course and topic-related components
- **Auth**: Contains authentication-related components
- **API**: Contains API service layer and HTTP client

## API Integration

API integration is handled through a service layer that abstracts the API calls:

1. **httpClient**: Base HTTP client that handles requests, timeouts, and error handling
2. **Service modules**: Specific services for different domains (courses, users, config)
3. **API types**: TypeScript types for request/response objects

This architecture makes it easy to:
- Add new API endpoints
- Handle authentication
- Mock API responses for testing
- Reuse API calls across components
