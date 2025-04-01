
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, BookOpen } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to master algorithms?</h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Follow our structured four-step approach and transform the way you understand and solve problems
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
          <Button 
            asChild
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold flex-1"
          >
            <Link to="/problems" className="flex items-center justify-center px-8 py-6">
              <Code className="mr-2 h-5 w-5" />
              Solve Problems
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button 
            asChild
            size="lg"
            variant="outline"
            className="bg-transparent border-gray-400 text-white px-8 py-6 flex-1"
          >
            <Link to="/topics" className="flex items-center justify-center">
              <BookOpen className="mr-2 h-5 w-5" />
              Study Content
            </Link>
          </Button>
        </div>
        
        <div className="mt-16 max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 text-left">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">DSA Learning Path</h3>
              <p className="text-gray-400 mb-4">
                Master algorithms and data structures through our structured approach with step-by-step problem-solving guidance.
              </p>
              <Link 
                to="/topics/dsa" 
                className="text-blue-400 hover:text-blue-300 flex items-center"
              >
                Explore DSA path
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">System Design Path</h3>
              <p className="text-gray-400 mb-4">
                Learn to design scalable systems and applications with different modeling techniques and architecture patterns.
              </p>
              <Link 
                to="/topics/system-design" 
                className="text-blue-400 hover:text-blue-300 flex items-center"
              >
                Explore System Design
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
