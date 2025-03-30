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
import { HelpCircle, Lightbulb } from 'lucide-react';

interface DSAProblemDetailProps {
  problemId: string;
}

const DSAProblemDetail: React.FC<DSAProblemDetailProps> = ({ problemId }) => {
  const problem = findProblemById(problemId);
  const navigate = useNavigate();
  const [userSolution, setUserSolution] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState(problem?.language || 'javascript');
  const [testResults, setTestResults] = useState<Array<{ passed: boolean }>>(
    problem?.testCases ? problem.testCases.map(() => ({ passed: false })) : []
  );
  const [showHint, setShowHint] = useState(false);
  
  if (!problem) {
    return <div>Problem not found</div>;
  }

  const availableLanguages = ['javascript', 'python', 'java', 'cpp', 'c'];
  
  const getCodeTemplate = () => {
    if (!problem.codeTemplates) {
      return problem.codeTemplate || '';
    }
    
    return problem.codeTemplates[selectedLanguage] || problem.codeTemplate || '';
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
  
  const handleRunCode = () => {
    if (userSolution.length > 0) {
      const newResults = problem.testCases.map((_, index) => ({
        passed: Math.random() > 0.3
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

  const toggleHint = () => {
    if (!showHint) {
      toast({
        title: "Hint revealed",
        description: "Try your best before using more hints!",
      });
    }
    setShowHint(!showHint);
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    setUserSolution(problem.codeTemplates?.[language] || problem.codeTemplate || '');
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
              <Button variant="outline" size="icon" title="Get a hint" onClick={toggleHint}>
                <HelpCircle className="h-4 w-4" />
              </Button>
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
              
              {showHint && problem.patternHint && (
                <div className="bg-amber-50 border border-amber-200 rounded-md p-4 my-4 dark:bg-amber-900/20 dark:border-amber-800">
                  <div className="flex items-start">
                    <Lightbulb className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                    <div>
                      <p className="font-medium text-amber-800 dark:text-amber-300">Hint</p>
                      <p className="text-amber-700 dark:text-amber-400">{problem.patternHint}</p>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="testcases">
              <TestCases testCases={problem.testCases} testResults={testResults} />
            </TabsContent>
          </Tabs>
          
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-2">Your Solution</h3>
            <CodeEditor 
              defaultValue={getCodeTemplate()} 
              onChange={setUserSolution}
              language={selectedLanguage}
              onLanguageChange={handleLanguageChange}
              availableLanguages={availableLanguages}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DSAProblemDetail;
