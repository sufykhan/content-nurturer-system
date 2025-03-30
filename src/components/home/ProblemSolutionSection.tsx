
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ConnectingLine from './ConnectingLine';

const ProblemSolutionSection = () => {
  return (
    <section className="py-24 bg-black text-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-14">
          {/* Left column: Problem capture */}
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-blue-400 mb-3">Capture the Problem</h2>
            <h3 className="text-5xl font-bold mb-6">Start mastering algorithms</h3>
            <p className="text-lg text-gray-300 mb-8">
              Our platform breaks down complex problems into step-by-step solutions,
              helping you understand the underlying patterns and concepts behind each algorithm.
            </p>
            
            <div className="flex flex-col gap-4 mb-8">
              {[
                'Learn problem-solving approaches',
                'Understand patterns across problems',
                'Master core algorithms and data structures'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>
            
            <Button 
              asChild
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-6"
              size="lg"
            >
              <Link to="/problems" className="flex items-center gap-2">
                Try a practice problem
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
          
          {/* Right column: Screenshot/code example */}
          <div className="flex-1">
            <Card className="bg-gray-900 border-gray-700 overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="bg-gray-800 p-3 border-b border-gray-700 flex items-center gap-2">
                  <Code className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300 font-mono text-sm">Problem: Is Number Prime?</span>
                </div>
                <div className="p-5">
                  <pre className="font-mono text-sm text-gray-300 whitespace-pre-wrap">
                    <code>{`function isPrime(n) {
  // Your solution here
  if (n <= 1) return false;
  if (n <= 3) return true;
  
  if (n % 2 === 0 || n % 3 === 0) return false;
  
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  
  return true;
}`}</code>
                  </pre>
                </div>
                <div className="bg-gray-800 p-3 flex justify-between items-center border-t border-gray-700">
                  <span className="text-green-400 text-sm">✓ All test cases passed</span>
                  <Button variant="outline" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white border-none">
                    View Solution
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Connecting line to next section */}
      <ConnectingLine position="left" className="hidden md:block" />
    </section>
  );
};

export default ProblemSolutionSection;
