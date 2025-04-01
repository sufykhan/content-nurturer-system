
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

const InitialHook = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-900 to-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="text-yellow-400">3 months</span> of focused learning beats <span className="text-yellow-400">years</span> of scattered information
          </h2>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            There's too much information out there. We've distilled what actually matters.
          </p>
          
          <div className="bg-gray-900 bg-opacity-50 p-6 rounded-lg mb-10">
            <div className="flex flex-col md:flex-row justify-center gap-8 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300">What others achieve in <span className="text-white font-bold">years</span> of random tutorials</p>
              </div>
              
              <div className="hidden md:block text-2xl text-yellow-400 font-bold">→</div>
              
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300">You'll master in <span className="text-white font-bold">3 months</span> with our dedicated path</p>
              </div>
            </div>
          </div>
          
          <Button 
            asChild
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
          >
            <Link to="/problems" className="flex items-center">
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InitialHook;
