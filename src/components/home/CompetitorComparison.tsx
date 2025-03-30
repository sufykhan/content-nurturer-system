
import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import ConnectingLine from './ConnectingLine';

const CompetitorComparison = () => {
  const competitors = [
    {
      name: "LeetCode",
      weaknesses: [
        "No structured learning path",
        "Random problems without context",
        "Limited conceptual explanations"
      ]
    },
    {
      name: "TUF/YouTube",
      weaknesses: [
        "Countless scattered videos",
        "Superficial explanations",
        "No coherent learning structure"
      ]
    },
    {
      name: "CodeForces",
      weaknesses: [
        "Competition-focused problems",
        "Not interview-relevant",
        "Steep learning curve"
      ]
    }
  ];

  return (
    <section className="py-24 bg-black text-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">The Only Platform You Need</h2>
          <h3 className="text-5xl font-bold mb-6">Stop hopping between resources</h3>
          <p className="text-lg text-gray-300">
            Get everything you need in one structured learning environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {competitors.map((competitor, index) => (
            <Card key={index} className="bg-gray-900 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-200">{competitor.name}</h3>
                <ul className="space-y-3">
                  {competitor.weaknesses.map((weakness, wIndex) => (
                    <li key={wIndex} className="flex items-center gap-2 text-gray-300">
                      <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-gray-900 border-gray-700 max-w-3xl mx-auto">
          <CardContent className="p-6">
            <h3 className="text-2xl font-bold mb-4 text-center">Our Platform</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Structured learning pathways",
                "Interview-relevant problems",
                "Step-by-step explanations",
                "Conceptual understanding",
                "Optimized learning sequence",
                "Complete algorithm mastery"
              ].map((strength, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-200">{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      
      {/* Connecting line to next section */}
      <ConnectingLine position="right" className="hidden md:block" />
    </section>
  );
};

export default CompetitorComparison;
