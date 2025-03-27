
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Clock } from 'lucide-react';

// Sample data for featured topics
const featuredTopics = [
  {
    id: 1,
    title: "Introduction to Spring Boot",
    description: "Learn the fundamentals of Spring Boot framework, including dependency injection, auto-configuration, and building RESTful APIs.",
    category: "Java",
    students: 1245,
    duration: "4 weeks",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Role-Based Access Control (RBAC)",
    description: "Understand RBAC principles and implementation in modern applications with a focus on security best practices.",
    category: "Security",
    students: 745,
    duration: "3 weeks",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Microservices Architecture",
    description: "Explore microservices design, implementation, and deployment strategies for building scalable distributed systems.",
    category: "System Design",
    students: 1107,
    duration: "8 weeks",
    image: "https://images.unsplash.com/photo-1599658880436-c61792e70672?q=80&w=1000&auto=format&fit=crop"
  }
];

const FeaturedTopics = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold">Featured Topics</h2>
            <p className="text-muted-foreground mt-2">Explore our most popular educational content</p>
          </div>
          <Button asChild variant="outline" className="mt-4 md:mt-0">
            <Link to="/topics" className="flex items-center">
              View All Topics
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTopics.map((topic) => (
            <Card key={topic.id} className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={topic.image} 
                  alt={topic.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                    {topic.category}
                  </Badge>
                </div>
                <CardTitle className="mt-2 line-clamp-2">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-3">{topic.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between pt-2 text-sm text-muted-foreground border-t">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{topic.students} students</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{topic.duration}</span>
                </div>
              </CardFooter>
              <Link 
                to={`/topics/${topic.id}`} 
                className="absolute inset-0 z-10" 
                aria-label={`View ${topic.title}`}
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTopics;
