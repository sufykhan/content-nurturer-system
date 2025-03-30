
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { findProblemById } from '@/data/dsaProblems';
import { InfoIcon } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface DSAProblemSolutionProps {
  problemId: string;
  step: number;
}

const DSAProblemSolution: React.FC<DSAProblemSolutionProps> = ({ problemId, step }) => {
  const problem = findProblemById(problemId);
  const navigate = useNavigate();
  const [selectedOptionNumber, setSelectedOptionNumber] = useState<number | null>(null);
  
  if (!problem) {
    return <div>Problem not found</div>;
  }

  const totalSteps = problem.solution?.steps?.length || 0;
  const currentStep = problem.solution?.steps?.[step - 1];
  
  const handlePrevious = () => {
    if (step > 1) {
      navigate(`/problems/${problemId}/solution/${step - 1}`);
    } else {
      navigate(`/problems/${problemId}`);
    }
  };
  
  const handleNext = () => {
    if (step < totalSteps) {
      navigate(`/problems/${problemId}/solution/${step + 1}`);
    } else {
      navigate(`/problems`);
    }
  };
  
  const handleSelectOption = (optionNumber: number) => {
    setSelectedOptionNumber(optionNumber);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="w-full bg-gray-200 h-2 rounded-full">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-full rounded-full ${i < step ? 'bg-primary' : 'bg-gray-300'}`}
              style={{ 
                width: `${100 / totalSteps}%`, 
                display: 'inline-block' 
              }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span key={i} className="text-sm">Step {i + 1}</span>
          ))}
        </div>
      </div>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{currentStep?.title || `Step ${step}: Solution`}</span>
            {currentStep?.helpText && (
              <Tooltip>
                <TooltipTrigger>
                  <InfoIcon className="h-5 w-5" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">{currentStep.helpText}</p>
                </TooltipContent>
              </Tooltip>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentStep?.content && (
            <div className="prose max-w-none dark:prose-invert mb-6">
              <div dangerouslySetInnerHTML={{ __html: currentStep.content }} />
            </div>
          )}
          
          {currentStep?.code && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Solution Code</h3>
              <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-auto text-sm">
                <code dangerouslySetInnerHTML={{ __html: currentStep.code }} />
              </pre>
            </div>
          )}
          
          {currentStep?.options && (
            <div className="mb-6 space-y-4">
              <h3 className="text-lg font-medium">Select the correct answer:</h3>
              <div className="space-y-2">
                {currentStep.options.map((option, index) => (
                  <div 
                    key={index}
                    className={`
                      border rounded-md p-4 cursor-pointer transition-colors
                      ${selectedOptionNumber === index + 1 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                        : 'hover:bg-muted/50'
                      }
                    `}
                    onClick={() => handleSelectOption(index + 1)}
                  >
                    <div className="flex items-start">
                      <div className="mr-3 rounded-full bg-muted w-6 h-6 flex items-center justify-center">
                        {index + 1}
                      </div>
                      <div>{option}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="flex justify-between">
        <Button 
          variant="outline"
          onClick={handlePrevious}
        >
          Previous
        </Button>
        <Button 
          onClick={handleNext}
        >
          {step < totalSteps ? "Next" : "Finish"}
        </Button>
      </div>
    </div>
  );
};

export default DSAProblemSolution;
