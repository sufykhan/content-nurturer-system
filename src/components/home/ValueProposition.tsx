
import React from 'react';
import { CleanCode, FileCode, Brain } from 'lucide-react';

const ValueProposition = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why Our Approach Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Value Prop 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 p-5 rounded-full mb-6">
              <CleanCode className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Remove the Noise</h3>
            <p className="text-gray-700">
              Information isn't knowledge. We've curated what matters, cutting through 
              the endless stream of LinkedIn posts and GitHub repositories.
            </p>
          </div>
          
          {/* Value Prop 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 p-5 rounded-full mb-6">
              <FileCode className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Structured Learning</h3>
            <p className="text-gray-700">
              We've organized concepts into a logical progression that builds on itself,
              helping you develop deep understanding, not just surface knowledge.
            </p>
          </div>
          
          {/* Value Prop 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 p-5 rounded-full mb-6">
              <Brain className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Applied Problem-Solving</h3>
            <p className="text-gray-700">
              Theory means nothing without practice. Our problem sets reinforce concepts
              through real-world application and guided solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
