
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="bg-black text-white py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-5xl font-bold mb-6 text-gray-100">Ready to learn differently?</h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          No more jumping between countless tutorials and resources. Start your structured learning journey today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            asChild
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
          >
            <Link to="/topics" className="flex items-center px-8 py-6">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button 
            asChild
            size="lg"
            variant="outline"
            className="border-gray-600 text-gray-200 hover:bg-gray-800 px-8 py-6"
          >
            <Link to="/problems">Try Practice Problems</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
