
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

## API Contract Specification

### Base URL

```
https://api.edunest.com/v1
```

### Authentication

#### Login

**Endpoint:** `POST /auth/login`

**Request:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "token": "string",
    "expiresIn": "number",
    "user": {
      "id": "number",
      "username": "string",
      "role": "string"
    }
  }
}
```

#### Refresh Token

**Endpoint:** `POST /auth/refresh`

**Request:**
```json
{
  "refreshToken": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "token": "string",
    "refreshToken": "string",
    "expiresIn": "number"
  }
}
```

### Topics

#### Get All Topics

**Endpoint:** `GET /topics`

**Query Parameters:**
- page (number, default: 0)
- size (number, default: 10)
- category (string, optional)
- sort (string, default: "id,asc")

**Response:**
```json
{
  "status": "success",
  "data": {
    "content": [
      {
        "id": "number",
        "title": "string",
        "description": "string",
        "category": "string",
        "students": "number",
        "duration": "string",
        "image": "string",
        "instructor": "string",
        "lastUpdated": "string"
      }
    ],
    "pageable": {
      "pageNumber": "number",
      "pageSize": "number",
      "totalPages": "number",
      "totalElements": "number"
    }
  }
}
```

#### Get Topic By ID

**Endpoint:** `GET /topics/{id}`

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "title": "string",
    "description": "string",
    "longDescription": "string",
    "category": "string",
    "students": "number",
    "duration": "string",
    "image": "string",
    "instructor": "string",
    "lastUpdated": "string",
    "modules": [
      {
        "id": "number",
        "title": "string",
        "lessons": [
          {
            "id": "number",
            "title": "string",
            "isLocked": "boolean"
          }
        ],
        "isLocked": "boolean"
      }
    ]
  }
}
```

#### Create Topic

**Endpoint:** `POST /topics`

**Authorization Required:** Admin, Teacher

**Request:**
```json
{
  "title": "string",
  "description": "string",
  "longDescription": "string",
  "category": "string",
  "duration": "string",
  "image": "string",
  "modules": [
    {
      "title": "string",
      "lessons": ["string"],
      "isLocked": "boolean"
    }
  ]
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "title": "string",
    "description": "string"
  },
  "message": "Topic created successfully"
}
```

#### Update Topic

**Endpoint:** `PUT /topics/{id}`

**Authorization Required:** Admin, Teacher

**Request:**
```json
{
  "title": "string",
  "description": "string",
  "longDescription": "string",
  "category": "string",
  "duration": "string",
  "image": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "title": "string",
    "description": "string"
  },
  "message": "Topic updated successfully"
}
```

#### Delete Topic

**Endpoint:** `DELETE /topics/{id}`

**Authorization Required:** Admin

**Response:**
```json
{
  "status": "success",
  "message": "Topic deleted successfully"
}
```

### Content

#### Get Content for Lesson

**Endpoint:** `GET /topics/{topicId}/modules/{moduleId}/lessons/{lessonId}/content`

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "title": "string",
    "content": "string",
    "contentType": "string",
    "isLocked": "boolean",
    "lessonId": "number",
    "moduleId": "number",
    "topicId": "number"
  }
}
```

#### Create/Update Content

**Endpoint:** `POST /topics/{topicId}/modules/{moduleId}/lessons/{lessonId}/content`

**Authorization Required:** Admin, Teacher

**Request:**
```json
{
  "title": "string",
  "content": "string",
  "contentType": "string",
  "isLocked": "boolean"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "title": "string"
  },
  "message": "Content saved successfully"
}
```

### User Management

#### Get All Users

**Endpoint:** `GET /users`

**Authorization Required:** Admin

**Query Parameters:**
- page (number, default: 0)
- size (number, default: 10)
- role (string, optional)

**Response:**
```json
{
  "status": "success",
  "data": {
    "content": [
      {
        "id": "number",
        "username": "string",
        "firstName": "string",
        "lastName": "string",
        "role": "string"
      }
    ],
    "pageable": {
      "pageNumber": "number",
      "pageSize": "number",
      "totalPages": "number",
      "totalElements": "number"
    }
  }
}
```

#### Create User

**Endpoint:** `POST /users`

**Authorization Required:** Admin

**Request:**
```json
{
  "username": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "role": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "username": "string",
    "role": "string"
  },
  "message": "User created successfully"
}
```

#### Update User

**Endpoint:** `PUT /users/{id}`

**Authorization Required:** Admin

**Request:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "role": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "number",
    "username": "string",
    "role": "string"
  },
  "message": "User updated successfully"
}
```

#### Delete User

**Endpoint:** `DELETE /users/{id}`

**Authorization Required:** Admin

**Response:**
```json
{
  "status": "success",
  "message": "User deleted successfully"
}
```

## Error Responses

All API endpoints return standardized error responses:

```json
{
  "status": "error",
  "code": "number",
  "message": "string",
  "details": "object | null"
}
```

Common error codes:
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

## Getting Started

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
5. Open your browser and visit: `http://localhost:8080`

## License

This project is licensed under the MIT License - see the LICENSE file for details.
