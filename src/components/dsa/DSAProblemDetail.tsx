
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { findProblemById } from '@/data/dsaProblems';
import TestCases from './TestCases';
import CodeEditor from './CodeEditor';
import { toast } from '@/components/ui/use-toast';

interface DSAProblemDetailProps {
  problemId: string;
}

const DSAProblemDetail: React.FC<DSAProblemDetailProps> = ({ problemId }) => {
  const problem = findProblemById(problemId);
  const navigate = useNavigate();
  const [userSolution, setUserSolution] = useState('');
  const [testResults, setTestResults] = useState<Array<{ passed: boolean }>>(
    problem?.testCases ? problem.testCases.map(() => ({ passed: false })) : []
  );
  
  if (!problem) {
    return <div>Problem not found</div>;
  }
  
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
  
  const handleRunCode = () => {
    // Simulate running code against test cases
    if (userSolution.length > 0) {
      // In a real app, we would evaluate the code against the test cases
      const newResults = problem.testCases.map((_, index) => ({
        passed: Math.random() > 0.3 // Random success for demonstration
      }));
      setTestResults(newResults);
      
      const allPassed = newResults.every(result => result.passed);
      if (allPassed) {
        toast({
          title: "All test cases passed!",
          description: "Great job! Your solution works correctly.",
        });
      } else {
        toast({
          title: "Some test cases failed",
          description: "Check your solution and try again.",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Empty solution",
        description: "Please write some code before running tests.",
        variant: "destructive",
      });
    }
  };
  
  const handleSubmit = () => {
    // Check if all tests pass before allowing submission
    const allPassed = testResults.every(result => result.passed);
    if (allPassed) {
      navigate(`/problems/${problemId}/solution/1`);
    } else {
      toast({
        title: "Cannot submit yet",
        description: "Please make sure all test cases pass before submitting.",
        variant: "destructive",
      });
    }
  };
  
  const handleViewSolution = () => {
    navigate(`/problems/${problemId}/solution/1`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{problem.title}</CardTitle>
              <Badge variant="outline" className={`mt-2 ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </Badge>
            </div>
            <div className="space-x-2">
              <Button variant="outline" onClick={handleRunCode}>Run Code</Button>
              <Button variant="outline" onClick={handleSubmit}>Submit</Button>
              <Button onClick={handleViewSolution}>View Solution</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="description" className="space-y-4">
            <TabsList>
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="testcases">Test Cases</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="space-y-4">
              <div className="prose max-w-none dark:prose-invert">
                <div dangerouslySetInnerHTML={{ __html: problem.description }} />
                
                {problem.examples && (
                  <>
                    <h3>Example:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-auto">
                      {problem.examples}
                    </pre>
                  </>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="testcases">
              <TestCases testCases={problem.testCases} testResults={testResults} />
            </TabsContent>
          </Tabs>
          
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-2">Your Solution</h3>
            <CodeEditor 
              defaultValue={problem.codeTemplate || ''} 
              onChange={setUserSolution}
              language={problem.language || 'javascript'}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DSAProblemDetail;
