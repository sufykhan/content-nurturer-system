
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-blue-700 text-white">
      <div className="container mx-auto px-4 py-16 md:py-28">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Learn With Structure
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
            Cut through the noise and master tech skills with our structured learning pathways
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button 
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-blue-50 text-lg"
            >
              <Link to="/topics">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 text-lg"
            >
              <Link to="/problems">
                Practice Problems
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
