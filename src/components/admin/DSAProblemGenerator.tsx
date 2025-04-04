
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateDSAProblem } from '@/utils/dsaProblemGenerator';
import { DSAProblem } from '@/types/course';
import { toast } from '@/components/ui/use-toast';

const PROBLEM_PATTERNS = [
  'Binary Search',
  'Two Pointers',
  'Sliding Window',
  'Depth-First Search',
  'Breadth-First Search',
  'Dynamic Programming',
  'Backtracking',
  'Greedy Algorithms',
  'Divide and Conquer',
  'Graph Algorithms',
  'Union Find',
  'Trie',
  'Heap',
  'Hash Table'
];

type Difficulty = 'Easy' | 'Medium' | 'Hard';

interface DSAProblemGeneratorProps {
  onProblemGenerated?: (problem: DSAProblem) => void;
}

const DSAProblemGenerator: React.FC<DSAProblemGeneratorProps> = ({ onProblemGenerated }) => {
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [pattern, setPattern] = useState(PROBLEM_PATTERNS[0]);
  const [description, setDescription] = useState('');
  const [examples, setExamples] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleGenerate = () => {
    if (!title || !description) {
      toast({
        title: "Missing information",
        description: "Please provide at least a title and description.",
        variant: "destructive",
      });
      return;
    }
    
    setIsGenerating(true);
    
    try {
      // Generate the problem
      const problem = generateDSAProblem(
        title,
        difficulty,
        pattern,
        description,
        examples
      );
      
      // Call the callback if provided
      if (onProblemGenerated) {
        onProblemGenerated(problem);
      }
      
      toast({
        title: "Problem generated successfully",
        description: `"${title}" has been created with ${problem.solutionSteps.length} solution steps.`,
      });
      
      // Reset the form
      setTitle('');
      setDescription('');
      setExamples('');
    } catch (error) {
      toast({
        title: "Error generating problem",
        description: String(error),
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Generate DSA Problem</CardTitle>
        <CardDescription>
          Create a new DSA problem with solution steps
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Problem Title</Label>
          <Input
            id="title"
            placeholder="e.g., Binary Search in Sorted Array"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select value={difficulty} onValueChange={(value) => setDifficulty(value as Difficulty)}>
              <SelectTrigger id="difficulty">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="pattern">Algorithm Pattern</Label>
            <Select value={pattern} onValueChange={setPattern}>
              <SelectTrigger id="pattern">
                <SelectValue placeholder="Select pattern" />
              </SelectTrigger>
              <SelectContent>
                {PROBLEM_PATTERNS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="description">Problem Description (HTML)</Label>
          <Textarea
            id="description"
            placeholder="<p>Write a detailed problem description...</p>"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[100px]"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="examples">Examples</Label>
          <Textarea
            id="examples"
            placeholder="Input: nums = [1,3,5,6], target = 5
Output: 2"
            value={examples}
            onChange={(e) => setExamples(e.target.value)}
            className="min-h-[80px] font-mono"
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating || !title || !description}
          className="w-full"
        >
          {isGenerating ? "Generating..." : "Generate Problem"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DSAProblemGenerator;
