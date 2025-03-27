
import React from 'react';
import TopicCard from './TopicCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

// Sample data
const topics = [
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
    id: 2,
    title: "Advanced Design Patterns",
    description: "Explore common design patterns used in software development with practical examples and implementation strategies.",
    category: "Software Design",
    students: 892,
    duration: "6 weeks",
    image: "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?q=80&w=1000&auto=format&fit=crop"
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
    id: 4,
    title: "RESTful API Development",
    description: "Create robust and scalable RESTful APIs following best practices, documentation standards, and testing methodologies.",
    category: "Web Development",
    students: 1563,
    duration: "5 weeks",
    image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Database Optimization Techniques",
    description: "Learn advanced database optimization strategies including indexing, query optimization, and performance tuning.",
    category: "Databases",
    students: 678,
    duration: "4 weeks",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1000&auto=format&fit=crop"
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

const TopicList = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search topics..."
            className="pl-10"
          />
        </div>
        <div className="w-full md:w-48">
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="java">Java</SelectItem>
              <SelectItem value="software-design">Software Design</SelectItem>
              <SelectItem value="security">Security</SelectItem>
              <SelectItem value="web-development">Web Development</SelectItem>
              <SelectItem value="databases">Databases</SelectItem>
              <SelectItem value="system-design">System Design</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            id={topic.id}
            title={topic.title}
            description={topic.description}
            category={topic.category}
            students={topic.students}
            duration={topic.duration}
            image={topic.image}
          />
        ))}
      </div>
    </div>
  );
};

export default TopicList;
