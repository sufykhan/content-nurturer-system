import React from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Users, BookOpen, Award, Calendar } from 'lucide-react';

// Sample data - would be fetched from API in a real application
const topicsData = [
  {
    id: 1,
    title: "Introduction to Spring Boot",
    description: "Learn the fundamentals of Spring Boot framework, including dependency injection, auto-configuration, and building RESTful APIs.",
    longDescription: `
      # Introduction to Spring Boot

      Spring Boot is a popular framework for building Java applications. It simplifies the development process by providing default configurations and reducing boilerplate code.

      ## What you'll learn
      
      - Understanding Spring Boot's core features
      - Setting up your development environment
      - Implementing dependency injection
      - Creating RESTful APIs
      - Working with databases using Spring Data
      - Testing Spring Boot applications
      
      ## Prerequisites
      
      - Basic knowledge of Java programming
      - Familiarity with object-oriented concepts
      - Understanding of REST architectural principles
    `,
    category: "Java",
    students: 1245,
    duration: "4 weeks",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
    instructor: "John Smith",
    lastUpdated: "2023-11-15",
    modules: [
      {
        title: "Getting Started with Spring Boot",
        lessons: ["Introduction to Spring Framework", "Setting Up Development Environment", "Your First Spring Boot Application"]
      },
      {
        title: "Spring Boot Core Concepts",
        lessons: ["Dependency Injection", "Auto-Configuration", "Spring Boot Starters"]
      },
      {
        title: "Building RESTful APIs",
        lessons: ["REST Principles", "Creating Controllers", "Request Mapping", "Response Handling"]
      },
      {
        title: "Working with Databases",
        lessons: ["Spring Data JPA", "Database Configuration", "Repository Pattern", "CRUD Operations"]
      }
    ]
  },
  // Other topics would be defined here
];

const TopicDetail = () => {
  const { id } = useParams<{ id: string }>();
  const topicId = parseInt(id || '1');
  
  // Find the topic by ID (in a real application, this would be fetched from an API)
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="rounded-lg overflow-hidden mb-6">
            <img 
              src={topic.image} 
              alt={topic.title}
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>
          
          <h1 className="text-3xl font-bold mb-4">{topic.title}</h1>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{topic.students} students</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{topic.duration}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Last updated: {topic.lastUpdated}</span>
            </div>
          </div>
          
          <Tabs defaultValue="overview">
            <TabsList className="mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: 
                topic.longDescription
                  .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-6 mb-4">$1</h1>')
                  .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-5 mb-3">$1</h2>')
                  .replace(/^- (.*$)/gm, '<li class="ml-6">$1</li>')
                  .replace(/^\n+/gm, '</ul><ul>')
              }} />
            </TabsContent>
            
            <TabsContent value="content">
              <div className="space-y-6">
                {topic.modules.map((module, idx) => (
                  <div key={idx} className="border rounded-lg p-4">
                    <h3 className="text-lg font-semibold mb-3">Module {idx + 1}: {module.title}</h3>
                    <ul className="space-y-2">
                      {module.lessons.map((lesson, lessonIdx) => (
                        <li key={lessonIdx} className="flex items-start gap-3">
                          <BookOpen className="h-5 w-5 text-blue-500 mt-0.5" />
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="resources">
              <div className="space-y-4">
                <p>Additional learning materials and resources for this topic:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                    <span>Spring Boot Documentation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                    <span>Sample Code Repository (GitHub)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                    <span>Exercise Worksheets (PDF)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                    <span>Related Articles and Research Papers</span>
                  </li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div>
          <div className="border rounded-lg p-6 sticky top-6">
            <h2 className="text-xl font-bold mb-4">Enroll in this Topic</h2>
            <p className="text-muted-foreground mb-6">Gain access to all lessons, exercises, and resources.</p>
            
            <div className="space-y-6">
              <div className="flex justify-between text-lg font-semibold">
                <span>Free</span>
                <span>$0.00</span>
              </div>
              
              <Button className="w-full" size="lg">
                Enroll Now
              </Button>
              
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">This topic includes:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 mt-0.5" />
                    <span>{topic.modules.reduce((acc, module) => acc + module.lessons.length, 0)} lessons</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="h-4 w-4 mt-0.5" />
                    <span>Self-paced learning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-4 w-4 mt-0.5" />
                    <span>Certificate of completion</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;
