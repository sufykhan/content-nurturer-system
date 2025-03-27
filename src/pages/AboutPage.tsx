
import React from 'react';
import Layout from '@/components/layout/Layout';
import { Separator } from '@/components/ui/separator';

const AboutPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">About EduNest</h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-muted-foreground mb-8">
              EduNest is a comprehensive educational platform designed to provide structured, nested learning experiences across various domains, with a particular focus on software development and system design.
            </p>
            
            <Separator className="my-8" />
            
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="mb-6">
              Our mission is to make high-quality educational content accessible to learners worldwide through a well-organized, topic-based approach. We believe that structured learning paths lead to better understanding and retention of complex concepts.
            </p>
            
            <h2 className="text-2xl font-bold mb-4">Platform Features</h2>
            <ul className="space-y-3 mb-6">
              <li>
                <strong>Nested Topics:</strong> Content is organized in a hierarchical structure, allowing learners to navigate from foundational to advanced concepts seamlessly.
              </li>
              <li>
                <strong>Rich Content:</strong> Each topic includes comprehensive text, code examples, diagrams, and interactive elements to enhance the learning experience.
              </li>
              <li>
                <strong>Role-Based Access Control:</strong> Our platform supports different user roles (admin, instructor, student) with appropriate permissions for content creation and management.
              </li>
              <li>
                <strong>Robust Backend:</strong> Built on Spring Boot with efficient design patterns to ensure reliability, scalability, and maintainability.
              </li>
            </ul>
            
            <h2 className="text-2xl font-bold mb-4">Technology Stack</h2>
            <p className="mb-3">
              Our educational platform is built using modern technologies:
            </p>
            <ul className="space-y-2 mb-6">
              <li><strong>Frontend:</strong> React, TypeScript, Tailwind CSS</li>
              <li><strong>Backend:</strong> Spring Boot, Java</li>
              <li><strong>Database:</strong> PostgreSQL</li>
              <li><strong>Authentication:</strong> JWT-based authentication with role-based access control</li>
              <li><strong>API:</strong> RESTful API with comprehensive documentation</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
