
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
