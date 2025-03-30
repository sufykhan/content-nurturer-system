
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Code, Cpu } from 'lucide-react';
import ConnectingLine from './ConnectingLine';

// Sample data for featured topics
const featuredTopics = [
  {
    id: 1,
    title: "Data Structures Fundamentals",
    description: "Master the core data structures that form the foundation of efficient algorithms and software design.",
    category: "DSA",
    icon: <Code className="h-8 w-8 text-blue-400" />,
    problems: 24,
    path: "/topics/1"
  },
  {
    id: 2,
    title: "System Design Patterns",
    description: "Learn proven architecture patterns to build scalable, maintainable applications in any environment.",
    category: "Architecture",
    icon: <Cpu className="h-8 w-8 text-blue-400" />,
    problems: 18,
    path: "/topics/6" 
  },
  {
    id: 3,
    title: "Algorithm Mastery Path",
    description: "Develop algorithmic thinking with increasingly challenging problems and step-by-step solutions.",
    category: "Algorithms",
    icon: <BookOpen className="h-8 w-8 text-blue-400" />,
    problems: 32,
    path: "/topics/3"
  }
];

const FeaturedTopics = () => {
  return (
    <section className="py-24 bg-black text-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h3 className="text-2xl font-semibold text-blue-400 mb-3">Featured Learning Paths</h3>
            <h2 className="text-5xl font-bold mb-6">Build your skills systematically</h2>
            <p className="text-lg text-gray-300 md:max-w-2xl">
              Structured knowledge paths designed to take you from fundamentals to mastery with practical, interview-focused content.
            </p>
          </div>
          <Button asChild variant="outline" className="mt-8 md:mt-0 border-gray-600 hover:bg-gray-800">
            <Link to="/topics" className="flex items-center">
              View All Paths
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTopics.map((topic) => (
            <Card key={topic.id} className="bg-gray-900 border-gray-700 overflow-hidden hover:shadow-lg transition-shadow border-t-4 border-t-blue-400 h-full flex flex-col">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="bg-blue-900/50 text-blue-300 hover:bg-blue-900">
                    {topic.category}
                  </Badge>
                </div>
                <div className="my-4 flex justify-start">{topic.icon}</div>
                <CardTitle className="text-2xl text-white">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-gray-300">
                <p>{topic.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between pt-2 border-t border-gray-700">
                <span className="text-sm text-gray-400">{topic.problems} practice problems</span>
                <Button asChild size="sm" variant="ghost" className="text-blue-400 hover:text-blue-300 hover:bg-gray-800">
                  <Link to={topic.path}>
                    Explore
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Connecting line to next section */}
      <ConnectingLine position="left" className="hidden md:block" />
    </section>
  );
};

export default FeaturedTopics;
