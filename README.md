
# EduNest - Educational Content Platform

EduNest is a comprehensive educational content platform built with React frontend and Spring Boot backend. The platform supports nested topics with rich content and role-based access control for content management.

## Features

- **Topic Management**: Browse, create, update, and delete educational topics
- **Rich Content**: Support for markdown, code samples, and multimedia content
- **Role-Based Access Control**: Different permissions for Admin, Teacher, and Student roles
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **API Documentation**: Comprehensive API docs with curl examples

## Frontend Technologies

- React
- TypeScript
- Tailwind CSS
- React Router
- React Query
- Lucide Icons
- Shadcn UI Components

## Backend Technologies

The backend is implemented using Spring Boot with the following key technologies:

- Java 17
- Spring Boot 3.x
- Spring Security with JWT
- Spring Data JPA
- PostgreSQL
- Lombok
- MapStruct

## Backend Architecture

The backend follows a layered architecture with the following components:

1. **Controller Layer**: REST API endpoints
2. **Service Layer**: Business logic implementation
3. **Repository Layer**: Data access layer
4. **Entity Layer**: Domain models
5. **Security Layer**: Authentication and authorization
6. **Exception Handling**: Global exception handler
7. **DTO Layer**: Data transfer objects for API requests/responses

## Spring Boot REST API

### API Base URL

```
https://api.edunest.com/v1
```

### Authentication Endpoints

#### Login

```bash
curl -X POST "https://api.edunest.com/v1/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin@example.com",
    "password": "admin123"
  }'
```

Response:

```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600,
    "user": {
      "id": 1,
      "username": "admin@example.com",
      "role": "ADMIN"
    }
  }
}
```

### Topic Endpoints

#### Get All Topics

```bash
curl -X GET "https://api.edunest.com/v1/topics?page=0&size=10&category=Java" \
  -H "Content-Type: application/json"
```

#### Get Topic by ID

```bash
curl -X GET "https://api.edunest.com/v1/topics/1" \
  -H "Content-Type: application/json"
```

#### Create Topic (Admin/Teacher only)

```bash
curl -X POST "https://api.edunest.com/v1/topics" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {your_token}" \
  -d '{
    "title": "Advanced Spring Security",
    "description": "Learn how to implement security in Spring applications",
    "category": "Java",
    "longDescription": "# Advanced Spring Security\n\nIn this topic...",
    "duration": "6 weeks",
    "modules": [
      {
        "title": "Introduction to Spring Security",
        "lessons": ["Basic Concepts", "Authentication vs Authorization"]
      }
    ]
  }'
```

#### Update Topic (Admin/Teacher only)

```bash
curl -X PUT "https://api.edunest.com/v1/topics/1" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {your_token}" \
  -d '{
    "title": "Updated Title",
    "description": "Updated description"
  }'
```

#### Delete Topic (Admin only)

```bash
curl -X DELETE "https://api.edunest.com/v1/topics/1" \
  -H "Authorization: Bearer {your_token}"
```

### Content Endpoints

#### Get Content for Topic

```bash
curl -X GET "https://api.edunest.com/v1/topics/1/content" \
  -H "Content-Type: application/json"
```

#### Create Content (Admin/Teacher only)

```bash
curl -X POST "https://api.edunest.com/v1/topics/1/content" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {your_token}" \
  -d '{
    "title": "Introduction to Spring Boot",
    "type": "LESSON",
    "moduleId": 1,
    "order": 1,
    "content": "# Introduction\n\nSpring Boot makes it easy to create...",
    "contentType": "MARKDOWN"
  }'
```

### User Management Endpoints (Admin only)

#### Get All Users

```bash
curl -X GET "https://api.edunest.com/v1/users?role=TEACHER" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {your_token}"
```

#### Create User

```bash
curl -X POST "https://api.edunest.com/v1/users" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {your_token}" \
  -d '{
    "username": "john.doe@example.com",
    "password": "securePassword123",
    "firstName": "John",
    "lastName": "Doe",
    "role": "TEACHER"
  }'
```

## Backend Implementation Guide

The backend should implement:

1. **JPA Entities**:
   - User
   - Topic
   - Module
   - Content
   - Role

2. **Controllers**:
   - AuthController
   - TopicController
   - ContentController
   - UserController

3. **Services**:
   - AuthService
   - TopicService
   - ContentService
   - UserService

4. **Security**:
   - JWT Authentication
   - Role-based authorization
   - Method-level security

5. **Exception Handling**:
   - Global exception handler
   - Custom exceptions
   - Meaningful error responses

## Getting Started

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
5. Open your browser and visit: `http://localhost:8080`

## License

This project is licensed under the MIT License - see the LICENSE file for details.
