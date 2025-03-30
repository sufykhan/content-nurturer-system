
import React from 'react';
import { MonitorCheck, BrainCircuit } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const UndetectabilitySection = () => {
  return (
    <section className="py-24 bg-black text-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-gray-100">Undetectability</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here's how we ensure that Interview Coder is undetectable.
          </p>

          {/* PRO Badge */}
          <div className="flex items-center justify-center mt-10">
            <div className="h-[1px] w-28 bg-gradient-to-r from-transparent to-yellow-500"></div>
            <div className="px-6 py-1 mx-4 text-yellow-400 font-bold text-lg tracking-widest">
              PRO
            </div>
            <div className="h-[1px] w-28 bg-gradient-to-l from-transparent to-yellow-500"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Screen Sharing Card */}
          <Card className="bg-gray-900/50 border border-gray-800 overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-full flex items-center justify-center mb-4">
                  <MonitorCheck className="h-6 w-6 text-yellow-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-100">Screen Sharing</h3>
                <p className="text-gray-300 mb-6">
                  Completely invisible during screen sharing.
                </p>
                <div className="rounded-md overflow-hidden">
                  <img 
                    src="/lovable-uploads/6ce01779-71a5-4781-9a52-0d64d57b000c.png" 
                    alt="Screen sharing interface showing code editor" 
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Solution Reasoning Card */}
          <Card className="bg-gray-900/50 border border-gray-800 overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-full flex items-center justify-center mb-4">
                  <BrainCircuit className="h-6 w-6 text-yellow-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-100">Solution Reasoning</h3>
                <p className="text-gray-300 mb-6">
                  Every solution is explained step by step, and every line of code comes with comments explaining how it works.
                </p>
                <div className="rounded-md overflow-hidden">
                  <img 
                    src="/lovable-uploads/6ce01779-71a5-4781-9a52-0d64d57b000c.png" 
                    alt="Solution reasoning with step-by-step explanations" 
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default UndetectabilitySection;
