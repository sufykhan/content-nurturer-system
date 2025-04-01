
# Content API Contract

## Get Lesson Content
Retrieves the content for a specific lesson.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/{lessonId}/content`
- **Method**: `GET`
- **Authentication Required**: Yes (User token)
- **Authorization**: Must be enrolled in the course or an admin

### Response
```json
{
  "content": "# Lesson Title\n\nThis is a markdown lesson with **bold** and *italic* text.",
  "contentType": "markdown"
}
```

### Status Codes
- `200 OK`: Content successfully retrieved
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User is not enrolled in the course or is not an admin
- `404 Not Found`: Course, module, or lesson not found

## Save Lesson Content
Saves or updates the content for a specific lesson.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/{lessonId}/content`
- **Method**: `PUT`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "content": "# Updated Lesson Title\n\nThis is updated content.",
  "contentType": "markdown"
}
```

### Response
```json
{
  "success": true
}
```

### Status Codes
- `200 OK`: Content successfully saved
- `400 Bad Request`: Invalid content format or missing required fields
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions
- `404 Not Found`: Course, module, or lesson not found

## Content Types
The API supports two content types:

1. `html`: Raw HTML content that will be rendered directly in the browser.
2. `markdown`: Markdown formatted text that will be converted to HTML for display.

## Content Versioning
Content changes are versioned to support undo/redo functionality:

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/{lessonId}/content/versions`
- **Method**: `GET`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Response
```json
{
  "versions": [
    {
      "id": "v1",
      "timestamp": "2023-06-15T10:30:00Z",
      "author": "admin@example.com"
    },
    {
      "id": "v2",
      "timestamp": "2023-06-16T14:45:00Z",
      "author": "admin@example.com"
    }
  ]
}
```

### Restore Version
- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/{lessonId}/content/versions/{versionId}/restore`
- **Method**: `POST`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Response
```json
{
  "success": true,
  "restoredVersion": "v1"
}
```

# Module Management API

## Get Modules
Retrieves all modules for a course.

- **URL**: `/api/courses/{courseId}/modules`
- **Method**: `GET`
- **Authentication Required**: Yes (User token)
- **Authorization**: Must be enrolled in the course or an admin

### Response
```json
[
  {
    "id": 1,
    "title": "Introduction to React",
    "isLocked": false,
    "lessons": [
      {
        "id": 1,
        "title": "Getting Started",
        "contentType": "markdown"
      }
    ]
  }
]
```

## Create Module
Creates a new module for a course.

- **URL**: `/api/courses/{courseId}/modules`
- **Method**: `POST`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "title": "New Module",
  "isLocked": false
}
```

### Response
```json
{
  "id": 3,
  "title": "New Module",
  "isLocked": false,
  "lessons": []
}
```

### Status Codes
- `201 Created`: Module successfully created
- `400 Bad Request`: Invalid input or missing required fields
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions

## Update Module
Updates an existing module.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}`
- **Method**: `PUT`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "title": "Updated Module Title",
  "isLocked": true
}
```

### Response
```json
{
  "id": 3,
  "title": "Updated Module Title",
  "isLocked": true,
  "lessons": [...]
}
```

### Status Codes
- `200 OK`: Module successfully updated
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions
- `404 Not Found`: Module not found

## Delete Module
Deletes a module.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}`
- **Method**: `DELETE`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Response
```json
{
  "success": true
}
```

### Status Codes
- `200 OK`: Module successfully deleted
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions
- `404 Not Found`: Module not found

## Reorder Modules
Changes the order of modules.

- **URL**: `/api/courses/{courseId}/modules/order`
- **Method**: `PUT`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "moduleIds": [3, 1, 2]
}
```

### Response
```json
{
  "success": true
}
```

# Lesson Management API

## Get Lessons
Retrieves all lessons for a module.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons`
- **Method**: `GET`
- **Authentication Required**: Yes (User token)
- **Authorization**: Must be enrolled in the course or an admin

### Response
```json
[
  {
    "id": 1,
    "title": "Introduction to React",
    "contentType": "markdown"
  }
]
```

## Create Lesson
Creates a new lesson for a module.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons`
- **Method**: `POST`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "title": "New Lesson",
  "content": "# New Lesson Content",
  "contentType": "markdown"
}
```

### Response
```json
{
  "id": 5,
  "title": "New Lesson",
  "contentType": "markdown"
}
```

### Status Codes
- `201 Created`: Lesson successfully created
- `400 Bad Request`: Invalid input or missing required fields
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions

## Update Lesson
Updates an existing lesson.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/{lessonId}`
- **Method**: `PUT`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "title": "Updated Lesson Title",
  "contentType": "html"
}
```

### Response
```json
{
  "id": 5,
  "title": "Updated Lesson Title",
  "contentType": "html"
}
```

### Status Codes
- `200 OK`: Lesson successfully updated
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions
- `404 Not Found`: Lesson not found

## Delete Lesson
Deletes a lesson.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/{lessonId}`
- **Method**: `DELETE`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Response
```json
{
  "success": true
}
```

### Status Codes
- `200 OK`: Lesson successfully deleted
- `401 Unauthorized`: User is not authenticated
- `403 Forbidden`: User does not have admin permissions
- `404 Not Found`: Lesson not found

## Reorder Lessons
Changes the order of lessons.

- **URL**: `/api/courses/{courseId}/modules/{moduleId}/lessons/order`
- **Method**: `PUT`
- **Authentication Required**: Yes (Admin token)
- **Authorization**: Admin users only

### Request Body
```json
{
  "lessonIds": [3, 1, 2]
}
```

### Response
```json
{
  "success": true
}
```

# Authentication API

## Login
Authenticates a user and returns a token.

- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Authentication Required**: No

### Request Body
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### Response
```json
{
  "user": {
    "id": 123,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "student"
  },
  "token": "jwt_token_here"
}
```

### Status Codes
- `200 OK`: Login successful
- `401 Unauthorized`: Invalid credentials
- `400 Bad Request`: Missing required fields

## Register
Creates a new user account.

- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Authentication Required**: No

### Request Body
```json
{
  "email": "newuser@example.com",
  "password": "securePassword123",
  "firstName": "Jane",
  "lastName": "Smith"
}
```

### Response
```json
{
  "user": {
    "id": 124,
    "email": "newuser@example.com",
    "firstName": "Jane",
    "lastName": "Smith",
    "role": "student"
  },
  "token": "jwt_token_here"
}
```

### Status Codes
- `201 Created`: Account created successfully
- `400 Bad Request`: Invalid input or missing required fields
- `409 Conflict`: Email already in use

## Google Authentication
Authenticates a user using Google OAuth.

- **URL**: `/api/auth/google`
- **Method**: `POST`
- **Authentication Required**: No

### Request Body
```json
{
  "token": "google_oauth_token_here"
}
```

### Response
```json
{
  "user": {
    "id": 125,
    "email": "googleuser@gmail.com",
    "firstName": "Google",
    "lastName": "User",
    "role": "student"
  },
  "token": "jwt_token_here"
}
```

# DSA Problems API

## Get All DSA Problems
Retrieves a list of all available DSA problems.

- **URL**: `/api/dsa/problems`
- **Method**: `GET`
- **Authentication Required**: Optional
- **Query Parameters**:
  - `difficulty`: Filter by difficulty (easy, medium, hard)
  - `category`: Filter by category (arrays, strings, etc.)
  - `page`: Page number for pagination
  - `limit`: Number of items per page

### Response
```json
{
  "problems": [
    {
      "id": "binary-search",
      "title": "Binary Search",
      "difficulty": "easy",
      "category": "search",
      "description": "Short problem description",
      "completionStatus": "completed" // Only if authenticated
    }
  ],
  "totalCount": 50,
  "page": 1,
  "totalPages": 5
}
```

## Get DSA Problem Details
Retrieves the full details of a specific DSA problem.

- **URL**: `/api/dsa/problems/{problemId}`
- **Method**: `GET`
- **Authentication Required**: Optional

### Response
```json
{
  "id": "binary-search",
  "title": "Binary Search",
  "difficulty": "easy",
  "category": "search",
  "description": "Full problem description with markdown formatting",
  "constraints": "1 <= nums.length <= 10^4\n-10^4 <= nums[i], target <= 10^4",
  "examples": [
    {
      "input": "nums = [-1,0,3,5,9,12], target = 9",
      "output": "4",
      "explanation": "9 exists in nums and its index is 4"
    }
  ],
  "hints": [
    "Try to use divide and conquer approach"
  ],
  "startingCode": {
    "javascript": "function binarySearch(nums, target) {\n  // Your code here\n}",
    "python": "def binary_search(nums, target):\n    # Your code here\n    pass",
    "java": "class Solution {\n    public int binarySearch(int[] nums, int target) {\n        // Your code here\n    }\n}"
  },
  "completionStatus": "in-progress", // Only if authenticated
  "userNotes": "My notes about this problem" // Only if authenticated
}
```

## Get Problem Solution Steps
Retrieves the guided solution steps for a DSA problem.

- **URL**: `/api/dsa/problems/{problemId}/solution`
- **Method**: `GET`
- **Authentication Required**: Yes
- **Authorization**: Must have subscription or sufficient points

### Response
```json
{
  "steps": [
    {
      "stepNumber": 1,
      "title": "Identify the Pattern",
      "content": "Step 1 content in markdown format",
      "options": [
        "Binary Search", 
        "Two Pointers", 
        "Sliding Window", 
        "Brute Force"
      ],
      "correctOption": 0,
      "hint": "Look at the array characteristics. Is it sorted?"
    },
    {
      "stepNumber": 2,
      "title": "Choose the Template",
      "content": "Step 2 content in markdown format",
      "options": [
        "Template I: Basic Binary Search",
        "Template II: Binary Search with Pre-processing",
        "Template III: Binary Search with Post-processing",
        "Template IV: Binary Search on Answer"
      ],
      "correctOption": 0,
      "hint": "Consider what type of binary search is needed."
    },
    {
      "stepNumber": 3,
      "title": "Implement Solution",
      "content": "Step 3 content in markdown format",
      "code": {
        "javascript": "function binarySearch(nums, target) {\n  // Implementation\n}",
        "python": "def binary_search(nums, target):\n    # Implementation",
        "java": "public int binarySearch(int[] nums, int target) {\n    // Implementation\n}"
      },
      "hint": "Remember the key components of binary search."
    },
    {
      "stepNumber": 4,
      "title": "Analyze Complexity",
      "content": "Step 4 content in markdown format explaining time and space complexity",
      "hint": "Consider how the input size affects operations."
    }
  ]
}
```

## Submit Solution
Submits a user's solution for a DSA problem.

- **URL**: `/api/dsa/problems/{problemId}/submit`
- **Method**: `POST`
- **Authentication Required**: Yes

### Request Body
```json
{
  "language": "javascript",
  "code": "function binarySearch(nums, target) {\n  // User's solution\n}"
}
```

### Response
```json
{
  "success": true,
  "results": {
    "passed": true,
    "testCases": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "expectedOutput": "4",
        "actualOutput": "4",
        "passed": true
      }
    ],
    "runtime": "52 ms",
    "memoryUsage": "41.5 MB"
  }
}
```

### Status Codes
- `200 OK`: Submission processed
- `400 Bad Request`: Invalid code or language
- `401 Unauthorized`: User not authenticated
- `422 Unprocessable Entity`: Code execution error

## Save User Progress
Saves a user's progress on a DSA problem.

- **URL**: `/api/dsa/problems/{problemId}/progress`
- **Method**: `POST`
- **Authentication Required**: Yes

### Request Body
```json
{
  "status": "in-progress", // or "completed", "bookmarked"
  "notes": "My personal notes about this problem",
  "currentCode": "function binarySearch(nums, target) {\n  // Partial solution\n}",
  "language": "javascript"
}
```

### Response
```json
{
  "success": true,
  "lastUpdated": "2023-07-15T14:30:00Z"
}
```

```

Let's ensure that our updated API contract covers all the necessary authentication and DSA-related endpoints. The updated document now includes:

1. Original content API endpoints
2. Authentication API endpoints:
   - Login
   - Register
   - Google authentication
3. DSA Problems API endpoints:
   - Get all problems
   - Get problem details
   - Get problem solution steps
   - Submit solution
   - Save user progress

Each section includes details about the endpoint URL, method, authentication requirements, request/response formats, and status codes.
