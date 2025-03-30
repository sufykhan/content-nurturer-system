
import React from 'react';
import { Code, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import ConnectingLine from './ConnectingLine';

const ContentShowcase = () => {
  return (
    <section className="py-20 bg-black text-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h3 className="text-blue-400 font-medium mb-4">Well-Researched Content</h3>
            <h2 className="text-5xl font-bold mb-6">Master algorithms step by step</h2>
            <p className="text-lg text-gray-300">
              Our curriculum breaks down complex topics into logical, digestible modules with detailed explanations at every step.
            </p>
          </div>

          <Card className="bg-gray-900 border-gray-700 overflow-hidden shadow-2xl mb-10">
            <CardContent className="p-0">
              <div className="bg-gray-800 p-3 border-b border-gray-700 flex items-center gap-2">
                <Code className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300 font-mono text-sm">Module: Optimizing Algorithms</span>
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-bold mb-4">Debug and Optimize</h4>
                <div className="mb-6 text-gray-300">
                  <p className="mb-4">
                    If solutions are incorrect or need optimization, we'll guide you through a systematic approach 
                    to debug and optimize your code, with before and after comparisons.
                  </p>
                </div>

                <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700 mb-6">
                  <h5 className="font-medium text-lg mb-3">What You'll Learn</h5>
                  <ul className="space-y-3">
                    {[
                      'Identifying time complexity issues in nested loops',
                      'Using hash maps to optimize data lookup operations',
                      'Trading space complexity for time efficiency',
                      'Analyzing algorithm performance with Big O notation'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="font-mono text-sm bg-gray-950 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-gray-300">
{`def twoSum(nums: List[int], target: int) -> List[int]:
    seen = {}  # Value -> index mapping
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []  # No solution found`}
                  </pre>
                </div>

                <div className="mt-6 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Time Complexity:</span>
                    <span className="text-green-400">O(n)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Space Complexity:</span>
                    <span className="text-yellow-400">O(n)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <div className="inline-flex p-1 bg-gray-800 rounded-full">
              <div className="w-2 h-2 bg-blue-400 rounded-full mx-1"></div>
              <div className="w-2 h-2 bg-gray-600 rounded-full mx-1"></div>
              <div className="w-2 h-2 bg-gray-600 rounded-full mx-1"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Connecting line to next section */}
      <ConnectingLine position="right" className="hidden md:block" />
    </section>
  );
};

export default ContentShowcase;
