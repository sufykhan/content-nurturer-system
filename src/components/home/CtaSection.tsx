
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CtaSection = () => {
  return (
    <section className="bg-primary text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to start learning?</h2>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
          Join thousands of students who are already expanding their knowledge through our structured educational content.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-blue-50"
          >
            <Link to="/topics">Browse Topics</Link>
          </Button>
          <Button 
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10"
          >
            <Link to="/about">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
