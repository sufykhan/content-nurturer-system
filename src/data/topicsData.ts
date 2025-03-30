import { Topic
  
 } from "@/types/course";
export const topicsData: Topic[] = [
  {
    id: "1",
    title: "Introduction to React",
    description: "Learn the basics of React development",
    longDescription:
      "This comprehensive course covers everything you need to know about React, from basic concepts to advanced patterns. You'll learn about components, state management, hooks, and more.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    duration: "10 hours",
    enrollmentCount: 1245,
    level: "beginner",
    modules: [
      {
        id: "1.1",
        title: "Getting Started with React",
        order: 1,
        isLocked: false,
        lessons: [
          {
            id: "1.1.1",
            title: "Introduction to React",
            content:
              "React is a JavaScript library for building user interfaces...",
            isMarkdownContent: false,
            order: 1,
          },
          {
            id: "1.1.2",
            title: "Setting up your environment",
            content:
              "To get started with React, you'll need to set up your development environment...",
            isMarkdownContent: false,
            order: 2,
          },
          {
            id: "1.1.3",
            title: "Your first React component",
            content:
              "Components are the building blocks of React applications...",
            isMarkdownContent: false,
            order: 3,
          },
        ],
      },
      {
        id: "1.2",
        title: "React Hooks",
        order: 2,
        isLocked: true,
        lessons: [
          {
            id: "1.2.1",
            title: "Introduction to Hooks",
            content: "Hooks are a feature introduced in React 16.8...",
            isMarkdownContent: false,
            order: 1,
          },
          {
            id: "1.2.2",
            title: "useState Hook",
            content: "The useState hook allows you to add state to functional components...",
            isMarkdownContent: false,
            order: 2,
          },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Advanced JavaScript",
    description: "Master advanced JavaScript concepts",
    longDescription:
      "Take your JavaScript skills to the next level with this advanced course...",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    duration: "8 hours",
    enrollmentCount: 832,
    level: "intermediate",
    modules: [
      {
        id: "2.1",
        title: "JavaScript Fundamentals Review",
        order: 1,
        isLocked: false,
        lessons: [
          {
            id: "2.1.1",
            title: "Variables and Data Types",
            content: "JavaScript has several data types including strings, numbers, booleans...",
            isMarkdownContent: false,
            order: 1,
          },
        ],
      },
      {
        id: "2.2",
        title: "Asynchronous JavaScript",
        order: 2,
        isLocked: true,
        lessons: [
          {
            id: "2.2.1",
            title: "Callbacks",
            content: "Callbacks are a traditional way to handle asynchronous operations in JavaScript...",
            isMarkdownContent: false,
            order: 1,
          },
        ],
      },
    ],
  },
];
