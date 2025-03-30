
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { problems } from '@/data/dsaProblems';

const DSAProblemList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  
  const filteredProblems = problems.filter(problem => 
    problem.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleSolve = (problemId: string) => {
    navigate(`/problems/${problemId}`);
  };
  
  const handleRandomProblem = () => {
    const randomIndex = Math.floor(Math.random() * problems.length);
    navigate(`/problems/${problems[randomIndex].id}`);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Monster 50 Guided Practice</h1>
      <p className="text-muted-foreground mb-8">
        Monster 50 is a curated collection of 50 representative coding problems that reinforce the patterns 
        taught in AlgoMonster. Each problem comes with guided, step-by-step solutions and AI assistance 
        to help you understand the concepts better. These handpicked questions are designed to strengthen 
        your problem-solving skills through guided practice in the fastest way possible.
      </p>
      
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <Input 
          placeholder="Search problems..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-80"
        />
        <Button onClick={handleRandomProblem}>
          Start Random Problem
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Problem</th>
              <th className="px-4 py-3 text-right">Difficulty</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProblems.map((problem) => (
              <tr key={problem.id} className="border-b hover:bg-muted/50">
                <td className="px-4 py-4">
                  {problem.status === 'timed' ? (
                    <Clock className="h-5 w-5 text-amber-500" />
                  ) : (
                    <BookOpen className="h-5 w-5 text-blue-500" />
                  )}
                </td>
                <td className="px-4 py-4">
                  {problem.title}
                </td>
                <td className="px-4 py-4 text-right">
                  <Badge variant="outline" className={`${getDifficultyColor(problem.difficulty)} font-normal`}>
                    {problem.difficulty}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-right">
                  <Button variant="outline" onClick={() => handleSolve(problem.id)}>
                    Solve
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DSAProblemList;
