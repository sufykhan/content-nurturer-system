
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to learn differently?</h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          No more jumping between countless tutorials and resources. Start your structured learning journey today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <Link to="/topics" className="flex items-center">
              Browse Topics
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button 
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10"
          >
            <Link to="/problems">Try Practice Problems</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
