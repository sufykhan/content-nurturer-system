
import React from 'react';
import { BookOpen, Map, Brain, LayoutGrid, Zap, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: <LayoutGrid className="h-10 w-10 text-blue-600" />,
    title: "Nested Topics",
    description: "Concepts build on each other in a logical progression, creating a knowledge tree that reinforces learning."
  },
  {
    icon: <Map className="h-10 w-10 text-blue-600" />,
    title: "Guided Learning Paths",
    description: "Follow structured pathways designed by experts to take you from fundamentals to mastery."
  },
  {
    icon: <BookOpen className="h-10 w-10 text-blue-600" />,
    title: "Concise Content",
    description: "No fluff or filler—just the essential knowledge you need, explained clearly and directly."
  },
  {
    icon: <Brain className="h-10 w-10 text-blue-600" />,
    title: "Practice Problems",
    description: "Reinforce concepts with carefully designed problems that build problem-solving muscles."
  },
  {
    icon: <Zap className="h-10 w-10 text-blue-600" />,
    title: "Step-by-Step Solutions",
    description: "Get unstuck with detailed, guided solution approaches that teach you how to think."
  },
  {
    icon: <CheckCircle2 className="h-10 w-10 text-blue-600" />,
    title: "Track Your Progress",
    description: "See your growth as you complete topics and solve problems, building confidence as you go."
  }
];

const Features = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">How You'll Learn</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform is designed to give you the most efficient and effective learning experience
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-6 border rounded-lg transition-all hover:shadow-md hover:border-blue-200"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
