
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ConnectingLine from './ConnectingLine';

const HeroSection = () => {
  return (
    <div className="bg-black text-white relative">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">Structured Learning</h2>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Master Tech Skills With Purpose
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
            Cut through the noise and master algorithms with our structured learning pathways
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <Button 
              asChild
              size="lg"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
            >
              <Link to="/topics" className="flex items-center py-6">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-gray-600 text-white hover:bg-gray-800 py-6"
            >
              <Link to="/problems">
                Practice Problems
              </Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Connecting line to next section */}
      <ConnectingLine position="left" className="hidden md:block" />
    </div>
  );
};

export default HeroSection;
