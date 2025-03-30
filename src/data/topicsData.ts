
import { Topic } from '@/types/course';

export const topicsData: Topic[] = [
  {
    id: 1,
    title: "Introduction to React",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Learn the basics of React development",
    longDescription: "This comprehensive course covers everything you need to know about React, from basic concepts to advanced patterns. You'll learn about components, state management, hooks, and more.",
    enrollmentCount: 1245,
    duration: "10 hours",
    author: "React Expert",
    modules: [
      {
        title: "Getting Started with React",
        lessons: [
          {
            title: "Introduction to React",
            content: "<h2>Introduction to React</h2><p>React is a JavaScript library for building user interfaces. It was developed by Facebook and is widely used for creating single-page applications.</p><p>In this lesson, we'll explore the core concepts of React and why it has become so popular among developers.</p>",
            isMarkdownContent: false
          },
          {
            title: "Setting up your environment",
            content: "<h2>Setting up your environment</h2><p>To get started with React, you'll need to set up your development environment. This involves installing Node.js, npm, and creating a new React project.</p><p>We'll guide you through the process step by step.</p>",
            isMarkdownContent: false
          },
          {
            title: "Your first React component",
            content: "<h2>Your first React component</h2><p>Components are the building blocks of React applications. In this lesson, you'll learn how to create your first React component and understand the component lifecycle.</p><p>You'll also learn about JSX, props, and state.</p>",
            isMarkdownContent: false
          }
        ]
      },
      {
        title: "React Hooks",
        isLocked: true,
        lessons: [
          {
            title: "Introduction to Hooks",
            content: "<h2>Introduction to Hooks</h2><p>Hooks are a feature introduced in React 16.8 that allow you to use state and other React features without writing a class.</p><p>In this lesson, we'll explore why hooks were introduced and how they can simplify your code.</p>",
            isMarkdownContent: false
          },
          {
            title: "useState Hook",
            content: "<h2>useState Hook</h2><p>The useState hook allows you to add state to functional components. We'll explore how to use it effectively and best practices.</p>",
            isMarkdownContent: false
          },
          {
            title: "useEffect Hook",
            content: "<h2>useEffect Hook</h2><p>The useEffect hook allows you to perform side effects in your components. We'll learn how to use it for data fetching, subscriptions, and more.</p>",
            isMarkdownContent: false
          },
          {
            title: "Custom Hooks",
            content: "<h2>Custom Hooks</h2><p>Custom hooks allow you to extract component logic into reusable functions. We'll learn how to create and use custom hooks in your applications.</p>",
            isMarkdownContent: false
          }
        ]
      },
      {
        title: "Advanced React Patterns",
        isLocked: true,
        lessons: [
          {
            title: "Higher-Order Components",
            content: "<h2>Higher-Order Components</h2><p>Higher-Order Components (HOCs) are an advanced technique in React for reusing component logic. We'll explore how to create and use HOCs effectively.</p>",
            isMarkdownContent: false
          },
          {
            title: "Render Props",
            content: "<h2>Render Props</h2><p>Render Props is a technique for sharing code between React components using a prop whose value is a function. We'll learn how to use render props for component composition.</p>",
            isMarkdownContent: false
          },
          {
            title: "Context API",
            content: "<h2>Context API</h2><p>The Context API provides a way to pass data through the component tree without having to pass props down manually at every level. We'll learn how to use it for state management.</p>",
            isMarkdownContent: false
          },
          {
            title: "Performance Optimization",
            content: "<h2>Performance Optimization</h2><p>In this lesson, we'll explore various techniques for optimizing the performance of your React applications, including memoization, lazy loading, and more.</p>",
            isMarkdownContent: false
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    description: "Master advanced JavaScript concepts",
    longDescription: "Take your JavaScript skills to the next level with this advanced course. You'll learn about closures, prototypes, async programming, and modern JavaScript features.",
    enrollmentCount: 832,
    duration: "8 hours",
    author: "JavaScript Expert",
    modules: [
      {
        title: "JavaScript Fundamentals Review",
        lessons: [
          {
            title: "Variables and Data Types",
            content: "<h2>Variables and Data Types</h2><p>JavaScript has several data types including strings, numbers, booleans, objects, and more. In this lesson, we'll review these data types and how to work with variables.</p>",
            isMarkdownContent: false
          },
          {
            title: "Functions and Scope",
            content: "<h2>Functions and Scope</h2><p>Functions are the building blocks of JavaScript programs. We'll explore different ways to define functions and understand variable scope.</p>",
            isMarkdownContent: false
          },
          {
            title: "Objects and Arrays",
            content: "<h2>Objects and Arrays</h2><p>Objects and arrays are fundamental data structures in JavaScript. We'll learn how to create, manipulate, and iterate over objects and arrays.</p>",
            isMarkdownContent: false
          }
        ]
      },
      {
        title: "Advanced JavaScript Concepts",
        isLocked: true,
        lessons: [
          {
            title: "Closures",
            content: "<h2>Closures</h2><p>Closures are a powerful JavaScript feature that allows functions to retain access to variables from their outer scope. We'll explore how closures work and how to use them effectively.</p>",
            isMarkdownContent: false
          },
          {
            title: "Prototypal Inheritance",
            content: "<h2>Prototypal Inheritance</h2><p>JavaScript uses prototypal inheritance, which differs from classical inheritance used in many other languages. We'll learn how the prototype chain works and how to leverage it.</p>",
            isMarkdownContent: false
          },
          {
            title: "This Keyword",
            content: "<h2>This Keyword</h2><p>The 'this' keyword in JavaScript can be tricky. We'll explore how its value is determined and how to control it using methods like bind, call, and apply.</p>",
            isMarkdownContent: false
          },
          {
            title: "ES6+ Features",
            content: "<h2>ES6+ Features</h2><p>Modern JavaScript (ES6 and beyond) introduced many powerful features like arrow functions, destructuring, spread operator, and more. We'll learn how to use these features to write cleaner, more concise code.</p>",
            isMarkdownContent: false
          }
        ]
      },
      {
        title: "Asynchronous JavaScript",
        isLocked: true,
        lessons: [
          {
            title: "Callbacks",
            content: "<h2>Callbacks</h2><p>Callbacks are a traditional way to handle asynchronous operations in JavaScript. We'll learn how to use callbacks and understand their limitations.</p>",
            isMarkdownContent: false
          },
          {
            title: "Promises",
            content: "<h2>Promises</h2><p>Promises provide a more elegant solution for handling asynchronous operations. We'll explore how to create, chain, and handle errors with promises.</p>",
            isMarkdownContent: false
          },
          {
            title: "Async/Await",
            content: "<h2>Async/Await</h2><p>Async/await is a modern syntax that makes asynchronous code look and behave more like synchronous code. We'll learn how to use these keywords to write cleaner async code.</p>",
            isMarkdownContent: false
          },
          {
            title: "Event Loop",
            content: "<h2>Event Loop</h2><p>The event loop is a fundamental concept in JavaScript that enables its non-blocking, asynchronous behavior. We'll explore how the event loop works and how it processes your asynchronous code.</p>",
            isMarkdownContent: false
          }
        ]
      }
    ]
  }
];
