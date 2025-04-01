import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, CheckCircle, Lightbulb, LayoutTemplate, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DSA_STEPS } from '@/constants/dsaSteps';

const WorkflowSteps = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-blue-400 font-medium mb-2">Our Structured Approach</h3>
          <h2 className="text-4xl font-bold mb-6">Solve Problems in Four Steps</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our methodology breaks down problem solving into a systematic approach that builds deep understanding
          </p>
        </div>

        <div className="mt-12 relative max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {/* Step 1: Identify the Pattern */}
              <CarouselItem className="md:basis-1/1 lg:basis-3/4">
                <div className="p-1">
                  <Card className="bg-gray-900 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                          <div className="flex items-center mb-4">
                            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center mr-3">
                              <span className="text-white font-bold">1</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Lightbulb className="h-5 w-5 text-yellow-400" />
                              <h3 className="text-2xl font-semibold text-white">Identify the Pattern</h3>
                            </div>
                          </div>
                          <p className="text-gray-300 mb-4">
                            Learn to recognize common algorithmic patterns like Binary Search, Two Pointers, or Sliding Window
                            that apply to a wide range of problems.
                          </p>
                          <div className="flex flex-col gap-3 mb-6">
                            {[
                              'Pattern recognition saves time during interviews',
                              'Provides a structured approach to any new problem',
                              'Builds a mental library of solution strategies'
                            ].map((item, index) => (
                              <div key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                                <span className="text-gray-300">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex-1 flex items-center justify-center">
                          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                            <h4 className="text-blue-400 mb-3">Example Pattern Recognition</h4>
                            <ul className="space-y-2">
                              <li className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                                <span>Sorted array → Consider Binary Search</span>
                              </li>
                              <li className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                                <span>Two values summing to target → Two Pointers</span>
                              </li>
                              <li className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                                <span>Subarray problems → Sliding Window</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>

              {/* Step 2: Choose the Template */}
              <CarouselItem className="md:basis-1/1 lg:basis-3/4">
                <div className="p-1">
                  <Card className="bg-gray-900 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                          <div className="flex items-center mb-4">
                            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center mr-3">
                              <span className="text-white font-bold">2</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <LayoutTemplate className="h-5 w-5 text-blue-400" />
                              <h3 className="text-2xl font-semibold text-white">Choose the Template</h3>
                            </div>
                          </div>
                          <p className="text-gray-300 mb-4">
                            Select the right implementation template for your identified pattern, adapting it to the specific requirements of your problem.
                          </p>
                          <div className="flex flex-col gap-3 mb-6">
                            {[
                              'Reusable templates speed up implementation',
                              'Variations help handle edge cases',
                              'Templates evolve as you gain experience'
                            ].map((item, index) => (
                              <div key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                                <span className="text-gray-300">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex-1 flex items-center justify-center">
                          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                            <h4 className="text-blue-400 mb-3">Template Selection</h4>
                            <ul className="space-y-2">
                              <li className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                                <span>Basic Binary Search vs. Modified</span>
                              </li>
                              <li className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                                <span>Fixed vs. Variable Sliding Window</span>
                              </li>
                              <li className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                                <span>Multiple Variations of Dynamic Programming</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>

              {/* Step 3: Implement Solution */}
              <CarouselItem className="md:basis-1/1 lg:basis-3/4">
                <div className="p-1">
                  <Card className="bg-gray-900 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                          <div className="flex items-center mb-4">
                            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center mr-3">
                              <span className="text-white font-bold">3</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Code className="h-5 w-5 text-purple-400" />
                              <h3 className="text-2xl font-semibold text-white">Implement Solution</h3>
                            </div>
                          </div>
                          <p className="text-gray-300 mb-4">
                            Translate your chosen algorithm into clean, efficient code, step by step with guidance on handling edge cases.
                          </p>
                          <div className="flex flex-col gap-3 mb-6">
                            {[
                              'Multiple language support (JavaScript, Python, Java, etc.)',
                              'Best practices for clean, readable code',
                              'Handling edge cases and optimizations'
                            ].map((item, index) => (
                              <div key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                                <span className="text-gray-300">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex-1">
                          <pre className="bg-gray-800 p-4 rounded-lg border border-gray-700 overflow-x-auto text-sm font-mono text-gray-300">
{`function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}`}
                          </pre>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>

              {/* Step 4: Analyze Complexity */}
              <CarouselItem className="md:basis-1/1 lg:basis-3/4">
                <div className="p-1">
                  <Card className="bg-gray-900 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                          <div className="flex items-center mb-4">
                            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center mr-3">
                              <span className="text-white font-bold">4</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <LineChart className="h-5 w-5 text-green-400" />
                              <h3 className="text-2xl font-semibold text-white">Analyze Complexity</h3>
                            </div>
                          </div>
                          <p className="text-gray-300 mb-4">
                            Understand the time and space complexity of your solution, and learn how to optimize it for better performance.
                          </p>
                          <div className="flex flex-col gap-3 mb-6">
                            {[
                              'Big O notation for time and space analysis',
                              'Compare different approaches by efficiency',
                              'Identify optimization opportunities'
                            ].map((item, index) => (
                              <div key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                                <span className="text-gray-300">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
                            <h4 className="text-blue-400 mb-4 text-lg">Binary Search Complexity</h4>
                            <div className="space-y-4">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-semibold">Time Complexity:</span>
                                  <span className="text-green-400">O(log n)</span>
                                </div>
                                <p className="text-sm text-gray-400">Search space is halved with each iteration</p>
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-semibold">Space Complexity:</span>
                                  <span className="text-green-400">O(1)</span>
                                </div>
                                <p className="text-sm text-gray-400">Uses constant extra space regardless of input size</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            </CarouselContent>
            <div className="flex justify-center mt-6 gap-4">
              <CarouselPrevious className="relative inset-auto bg-gray-800 hover:bg-gray-700 border-gray-700" />
              <CarouselNext className="relative inset-auto bg-gray-800 hover:bg-gray-700 border-gray-700" />
            </div>
          </Carousel>

          <div className="mt-10 flex justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
            >
              <Link to="/problems" className="flex items-center">
                Try a Problem
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSteps;
