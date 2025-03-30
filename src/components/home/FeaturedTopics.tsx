
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Code, Cpu } from 'lucide-react';

// Sample data for featured topics
const featuredTopics = [
  {
    id: 1,
    title: "Data Structures Fundamentals",
    description: "Master the core data structures that form the foundation of efficient algorithms and software design.",
    category: "DSA",
    icon: <Code className="h-8 w-8 text-primary" />,
    problems: 24,
    path: "/topics/1"
  },
  {
    id: 2,
    title: "System Design Patterns",
    description: "Learn proven architecture patterns to build scalable, maintainable applications in any environment.",
    category: "Architecture",
    icon: <Cpu className="h-8 w-8 text-primary" />,
    problems: 18,
    path: "/topics/6" 
  },
  {
    id: 3,
    title: "Algorithm Mastery Path",
    description: "Develop algorithmic thinking with increasingly challenging problems and step-by-step solutions.",
    category: "Algorithms",
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    problems: 32,
    path: "/topics/3"
  }
];

const FeaturedTopics = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Learning Paths</h2>
            <p className="text-muted-foreground">Structured knowledge to build your skills systematically</p>
          </div>
          <Button asChild variant="outline" className="mt-4 md:mt-0">
            <Link to="/topics" className="flex items-center">
              View All Paths
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTopics.map((topic) => (
            <Card key={topic.id} className="overflow-hidden hover:shadow-lg transition-shadow border-t-4 border-t-primary h-full flex flex-col">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                    {topic.category}
                  </Badge>
                </div>
                <div className="my-4 flex justify-start">{topic.icon}</div>
                <CardTitle className="text-2xl">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{topic.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between pt-2 border-t">
                <span className="text-sm text-muted-foreground">{topic.problems} practice problems</span>
                <Button asChild size="sm" variant="ghost">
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
    </section>
  );
};

export default FeaturedTopics;
