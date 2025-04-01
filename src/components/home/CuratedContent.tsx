
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, BookOpen, Award, Library } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CuratedContent = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-blue-600 font-medium mb-4">Step 1: Read & Understand</h3>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Curated Learning Content</h2>
            <p className="text-lg text-gray-700 mb-8">
              Our expert-crafted materials break down complex concepts into digestible modules, 
              building your knowledge from fundamentals to advanced topics.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: <BookOpen className="h-5 w-5 text-blue-600" />,
                  title: "Structured Learning Paths",
                  description: "Follow a carefully designed progression of topics that build on each other"
                },
                {
                  icon: <Award className="h-5 w-5 text-blue-600" />,
                  title: "Expert-Reviewed Content",
                  description: "Materials created and vetted by industry professionals and educators"
                },
                {
                  icon: <Library className="h-5 w-5 text-blue-600" />,
                  title: "Comprehensive Resources",
                  description: "Access articles, visual explanations, code examples, and interactive demos"
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <Link to="/topics" className="flex items-center">
                Browse Topics
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          
          <div>
            <Card className="overflow-hidden shadow-lg border-t-4 border-t-blue-500">
              <CardContent className="p-0">
                <div className="bg-blue-600 text-white p-4">
                  <h4 className="text-xl font-bold">Data Structures Fundamentals</h4>
                  <p className="text-blue-100">Module 1 of 4</p>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4">
                    Learn the essential building blocks that form the foundation of all efficient algorithms and software systems.
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    {[
                      'Array and String manipulation techniques',
                      'Hash tables and their applications',
                      'Linked Lists, Stacks, and Queues',
                      'Trees, Graphs, and advanced structures'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-1 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">4 topics completed</span>
                    </div>
                    <Button asChild variant="ghost" className="text-blue-600 hover:bg-blue-50">
                      <Link to="/topics/1">Continue</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CuratedContent;
