
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { DSA_STEPS } from '@/constants/dsaSteps';

const HeroSection = () => {
  return (
    <div className="bg-black text-white">
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Master Algorithms <span className="text-blue-300">Step by Step</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed mb-8">
              Our structured four-step approach transforms complex algorithms into clear, manageable concepts
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {DSA_STEPS.map((step) => (
                <div key={step.id} className="flex items-center gap-3 text-gray-100">
                  <div className="h-7 w-7 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center text-sm font-bold text-white">
                    {step.id}
                  </div>
                  <span>{step.title}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-lg"
              >
                <Link to="/problems" className="flex items-center">
                  Try a Problem
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-gray-600 text-white text-lg hover:bg-gray-800"
              >
                <Link to="/topics">
                  Browse Topics
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="lg:w-1/2 lg:pl-12">
            <div className="bg-gray-900 rounded-lg border border-gray-700 p-6 shadow-xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-100">Our Four-Step Approach</h3>
              
              {[
                {
                  step: "1. Identify the Pattern",
                  desc: "Recognize solution patterns that apply across problems"
                },
                {
                  step: "2. Choose the Template",
                  desc: "Select the right implementation template for your solution"
                },
                {
                  step: "3. Implement Solution",
                  desc: "Write clean, efficient code with guided implementation"
                },
                {
                  step: "4. Analyze Complexity",
                  desc: "Understand time/space tradeoffs and optimizations"
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-3 mb-4">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">{item.step}</p>
                    <p className="text-gray-300">{item.desc}</p>
                  </div>
                </div>
              ))}
              
              <div className="mt-6 pt-4 border-t border-gray-800">
                <Link to="/problems/binary-search/solution/1" className="text-blue-300 hover:text-blue-200 flex items-center">
                  See an example walkthrough
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
