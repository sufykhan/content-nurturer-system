
import React from 'react';
import { BookOpen, Users, Shield, Database, LayoutGrid, Lightbulb } from 'lucide-react';

const features = [
  {
    icon: <BookOpen className="h-10 w-10 text-blue-600" />,
    title: "Rich Content",
    description: "Access comprehensive learning materials including text, images, code samples, and interactive elements."
  },
  {
    icon: <LayoutGrid className="h-10 w-10 text-blue-600" />,
    title: "Nested Topics",
    description: "Explore hierarchical content organization that helps you build knowledge systematically from basics to advanced concepts."
  },
  {
    icon: <Shield className="h-10 w-10 text-blue-600" />,
    title: "Role-Based Access",
    description: "Secure content management with different permission levels for administrators, teachers, and students."
  },
  {
    icon: <Database className="h-10 w-10 text-blue-600" />,
    title: "Powerful Backend",
    description: "Built on Spring Boot with efficient design patterns ensuring scalability and maintainability."
  },
  {
    icon: <Users className="h-10 w-10 text-blue-600" />,
    title: "Collaborative Learning",
    description: "Engage with instructors and peers through comments, discussions, and shared resources."
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-blue-600" />,
    title: "Practical Examples",
    description: "Learn by doing with real-world examples and practical coding exercises that reinforce concepts."
  }
];

const Features = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Platform Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our educational platform provides a comprehensive learning experience with these powerful features
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-6 border rounded-lg transition-all hover:shadow-md hover:border-blue-200"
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
