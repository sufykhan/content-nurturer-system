
import React from 'react';
import Layout from '@/components/layout/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ApiDocsPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">API Documentation</h1>
          <p className="text-muted-foreground mb-8">
            Comprehensive documentation for the EduNest RESTful API, including endpoints, authentication, and examples.
          </p>
          
          <Tabs defaultValue="overview">
            <TabsList className="w-full border-b mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="authentication">Authentication</TabsTrigger>
              <TabsTrigger value="topics">Topics API</TabsTrigger>
              <TabsTrigger value="content">Content API</TabsTrigger>
              <TabsTrigger value="users">Users API</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle>API Overview</CardTitle>
                  <CardDescription>General information about the EduNest API</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Base URL</h3>
                    <p className="bg-muted p-2 rounded font-mono text-sm">https://api.edunest.com/v1</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Request Format</h3>
                    <p className="mb-2">All requests should be sent as JSON with the appropriate content type header:</p>
                    <p className="bg-muted p-2 rounded font-mono text-sm">Content-Type: application/json</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Response Format</h3>
                    <p className="mb-2">All responses are returned in JSON format:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "status": "success",
  "data": { ... },
  "message": "Optional message"
}`}
                    </pre>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Error Handling</h3>
                    <p className="mb-2">Errors are returned with appropriate HTTP status codes and error messages:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "status": "error",
  "code": 404,
  "message": "Resource not found",
  "details": { ... }
}`}
                    </pre>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Rate Limiting</h3>
                    <p>API requests are limited to 100 requests per minute per API key. Rate limit information is included in the response headers.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="authentication">
              <Card>
                <CardHeader>
                  <CardTitle>Authentication</CardTitle>
                  <CardDescription>How to authenticate with the EduNest API</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">JWT Authentication</h3>
                    <p className="mb-4">The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:</p>
                    <p className="bg-muted p-2 rounded font-mono text-sm">Authorization: Bearer [your_token]</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Login Endpoint</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-200">POST</Badge>
                      <code className="font-mono text-sm">/auth/login</code>
                    </div>
                    <p className="mb-2">Request Body:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "username": "user@example.com",
  "password": "password123"
}`}
                    </pre>
                    <p className="mt-4 mb-2">Response:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600,
    "user": {
      "id": 123,
      "username": "user@example.com",
      "role": "STUDENT"
    }
  }
}`}
                    </pre>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">JWT Token</h3>
                    <p>The JWT token contains the following claims:</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Subject (sub): User ID</li>
                      <li>Issued At (iat): Token issue timestamp</li>
                      <li>Expiration (exp): Token expiration timestamp</li>
                      <li>Roles: User's roles for authorization</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Refresh Token</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-200">POST</Badge>
                      <code className="font-mono text-sm">/auth/refresh</code>
                    </div>
                    <p className="mb-2">Request Body:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "refreshToken": "your_refresh_token"
}`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="topics">
              <Card>
                <CardHeader>
                  <CardTitle>Topics API</CardTitle>
                  <CardDescription>Endpoints for managing educational topics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">GET</Badge>
                        <code className="font-mono text-sm">/topics</code>
                      </div>
                      <Badge variant="outline">No Auth Required</Badge>
                    </div>
                    <p className="mb-2">Get all topics with pagination and filtering options.</p>
                    <p className="mb-2">Query Parameters:</p>
                    <ul className="list-disc pl-6 space-y-1 mb-4">
                      <li>page: Page number (default: 0)</li>
                      <li>size: Page size (default: 10)</li>
                      <li>sort: Sort field (default: "id,asc")</li>
                      <li>category: Filter by category</li>
                    </ul>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X GET "https://api.edunest.com/v1/topics?page=0&size=10&category=Java" -H "Content-Type: application/json"`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">GET</Badge>
                        <code className="font-mono text-sm">/topics/{`{id}`}</code>
                      </div>
                      <Badge variant="outline">No Auth Required</Badge>
                    </div>
                    <p className="mb-2">Get a specific topic by ID with all its details.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X GET "https://api.edunest.com/v1/topics/123" -H "Content-Type: application/json"`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-200">POST</Badge>
                        <code className="font-mono text-sm">/topics</code>
                      </div>
                      <Badge>ADMIN, TEACHER</Badge>
                    </div>
                    <p className="mb-2">Create a new topic.</p>
                    <p className="mb-2">Request Body:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "title": "Advanced Spring Security",
  "description": "Learn how to implement security in Spring applications",
  "category": "Java",
  "longDescription": "# Advanced Spring Security\\n\\nIn this topic...",
  "duration": "6 weeks",
  "modules": [
    {
      "title": "Introduction to Spring Security",
      "lessons": ["Basic Concepts", "Authentication vs Authorization"]
    }
  ]
}`}
                    </pre>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X POST "https://api.edunest.com/v1/topics" -H "Content-Type: application/json" -H "Authorization: Bearer {token}" -d '{
  "title": "Advanced Spring Security",
  "description": "Learn how to implement security in Spring applications",
  "category": "Java",
  "longDescription": "# Advanced Spring Security\\n\\nIn this topic...",
  "duration": "6 weeks",
  "modules": [
    {
      "title": "Introduction to Spring Security",
      "lessons": ["Basic Concepts", "Authentication vs Authorization"]
    }
  ]
}'`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">PUT</Badge>
                        <code className="font-mono text-sm">/topics/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN, TEACHER</Badge>
                    </div>
                    <p className="mb-2">Update an existing topic.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X PUT "https://api.edunest.com/v1/topics/123" -H "Content-Type: application/json" -H "Authorization: Bearer {token}" -d '{
  "title": "Updated Title",
  "description": "Updated description"
}'`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-200">DELETE</Badge>
                        <code className="font-mono text-sm">/topics/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN</Badge>
                    </div>
                    <p className="mb-2">Delete a topic.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X DELETE "https://api.edunest.com/v1/topics/123" -H "Authorization: Bearer {token}"`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="content">
              <Card>
                <CardHeader>
                  <CardTitle>Content API</CardTitle>
                  <CardDescription>Endpoints for managing educational content within topics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">GET</Badge>
                        <code className="font-mono text-sm">/topics/{`{topicId}`}/content</code>
                      </div>
                      <Badge variant="outline">No Auth Required</Badge>
                    </div>
                    <p className="mb-2">Get all content for a specific topic.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X GET "https://api.edunest.com/v1/topics/123/content" -H "Content-Type: application/json"`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">GET</Badge>
                        <code className="font-mono text-sm">/content/{`{id}`}</code>
                      </div>
                      <Badge variant="outline">No Auth Required</Badge>
                    </div>
                    <p className="mb-2">Get a specific content item by ID.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X GET "https://api.edunest.com/v1/content/456" -H "Content-Type: application/json"`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-200">POST</Badge>
                        <code className="font-mono text-sm">/topics/{`{topicId}`}/content</code>
                      </div>
                      <Badge>ADMIN, TEACHER</Badge>
                    </div>
                    <p className="mb-2">Create new content for a topic.</p>
                    <p className="mb-2">Request Body:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "title": "Introduction to Spring Boot",
  "type": "LESSON",
  "moduleId": 1,
  "order": 1,
  "content": "# Introduction\\n\\nSpring Boot makes it easy to create...",
  "contentType": "MARKDOWN"
}`}
                    </pre>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X POST "https://api.edunest.com/v1/topics/123/content" -H "Content-Type: application/json" -H "Authorization: Bearer {token}" -d '{
  "title": "Introduction to Spring Boot",
  "type": "LESSON",
  "moduleId": 1,
  "order": 1,
  "content": "# Introduction\\n\\nSpring Boot makes it easy to create...",
  "contentType": "MARKDOWN"
}'`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">PUT</Badge>
                        <code className="font-mono text-sm">/content/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN, TEACHER</Badge>
                    </div>
                    <p className="mb-2">Update existing content.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X PUT "https://api.edunest.com/v1/content/456" -H "Content-Type: application/json" -H "Authorization: Bearer {token}" -d '{
  "title": "Updated Introduction",
  "content": "# Updated Content\\n\\nThis is the updated introduction..."
}'`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-200">DELETE</Badge>
                        <code className="font-mono text-sm">/content/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN, TEACHER</Badge>
                    </div>
                    <p className="mb-2">Delete content.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X DELETE "https://api.edunest.com/v1/content/456" -H "Authorization: Bearer {token}"`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>Users API</CardTitle>
                  <CardDescription>Endpoints for user management and role-based access control</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">GET</Badge>
                        <code className="font-mono text-sm">/users</code>
                      </div>
                      <Badge>ADMIN</Badge>
                    </div>
                    <p className="mb-2">Get all users with pagination and filtering.</p>
                    <p className="mb-2">Query Parameters:</p>
                    <ul className="list-disc pl-6 space-y-1 mb-4">
                      <li>page: Page number (default: 0)</li>
                      <li>size: Page size (default: 10)</li>
                      <li>role: Filter by role (ADMIN, TEACHER, STUDENT)</li>
                    </ul>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X GET "https://api.edunest.com/v1/users?role=TEACHER" -H "Content-Type: application/json" -H "Authorization: Bearer {token}"`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">GET</Badge>
                        <code className="font-mono text-sm">/users/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN</Badge>
                    </div>
                    <p className="mb-2">Get a specific user by ID.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X GET "https://api.edunest.com/v1/users/123" -H "Content-Type: application/json" -H "Authorization: Bearer {token}"`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-200">POST</Badge>
                        <code className="font-mono text-sm">/users</code>
                      </div>
                      <Badge>ADMIN</Badge>
                    </div>
                    <p className="mb-2">Create a new user.</p>
                    <p className="mb-2">Request Body:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`{
  "username": "john.doe@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "TEACHER"
}`}
                    </pre>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X POST "https://api.edunest.com/v1/users" -H "Content-Type: application/json" -H "Authorization: Bearer {token}" -d '{
  "username": "john.doe@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "TEACHER"
}'`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">PUT</Badge>
                        <code className="font-mono text-sm">/users/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN</Badge>
                    </div>
                    <p className="mb-2">Update an existing user.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X PUT "https://api.edunest.com/v1/users/123" -H "Content-Type: application/json" -H "Authorization: Bearer {token}" -d '{
  "firstName": "John",
  "lastName": "Smith",
  "role": "ADMIN"
}'`}
                    </pre>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-200">DELETE</Badge>
                        <code className="font-mono text-sm">/users/{`{id}`}</code>
                      </div>
                      <Badge>ADMIN</Badge>
                    </div>
                    <p className="mb-2">Delete a user.</p>
                    <p className="mb-2">Example Request:</p>
                    <pre className="bg-muted p-3 rounded font-mono text-sm overflow-x-auto">
                      {`curl -X DELETE "https://api.edunest.com/v1/users/123" -H "Authorization: Bearer {token}"`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default ApiDocsPage;
