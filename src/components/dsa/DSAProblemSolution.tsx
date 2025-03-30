
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { findProblemById } from '@/data/dsaProblems';
import { InfoIcon, CheckCircle2, HelpCircle, Lightbulb } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { toast } from '@/components/ui/use-toast';

interface DSAProblemSolutionProps {
  problemId: string;
  step: number;
}

const DSAProblemSolution: React.FC<DSAProblemSolutionProps> = ({ problemId, step }) => {
  const problem = findProblemById(problemId);
  const navigate = useNavigate();
  const [selectedOptionNumber, setSelectedOptionNumber] = useState<number | null>(null);
  const [stepCompleted, setStepCompleted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  
  if (!problem) {
    return <div>Problem not found</div>;
  }

  // Define the 4 steps
  const steps = [
    { id: 1, title: "Identify the Pattern", isCompleted: step > 1 },
    { id: 2, title: "Choose the Template", isCompleted: step > 2 },
    { id: 3, title: "Implement Solution", isCompleted: step > 3 },
    { id: 4, title: "Analyze Complexity", isCompleted: step > 4 }
  ];
  
  // Get content for current step
  const getStepContent = () => {
    switch (step) {
      case 1:
        return {
          title: "Step 1: Identify the Pattern",
          content: `
            <p>Based on the problem description, which algorithm pattern would be most efficient to solve this problem?</p>
          `,
          options: [
            "Binary Search",
            "Two Pointers",
            "Sliding Window",
            "Brute Force"
          ],
          explanation: selectedOptionNumber === 1 
            ? "Correct! Binary search is the most efficient way to search a sorted array in O(log N) time."
            : "For a sorted array with a lookup operation, Binary Search provides O(log N) time complexity instead of O(N).",
          hint: "Look at the array characteristics. Is it sorted? What's the optimal search strategy for sorted arrays?"
        };
      case 2:
        return {
          title: "Step 2: Choose the Template",
          content: `
            <p>Which Binary Search template would be most appropriate for this problem?</p>
          `,
          options: [
            "Template I: Basic Binary Search",
            "Template II: Binary Search with Pre-processing",
            "Template III: Binary Search with Post-processing",
            "Template IV: Binary Search on Answer"
          ],
          explanation: selectedOptionNumber === 1 
            ? "Correct! Template I is sufficient since we're searching for an exact value in a sorted array."
            : "The basic Binary Search template is perfect for finding exact matches in a sorted array.",
          hint: "Consider what you're searching for. Is it a direct match of a value or something more complex? Do you need to process the result after finding a potential match?"
        };
      case 3:
        return {
          title: "Step 3: Implement Solution",
          content: `
            <p>Now, let's implement the Binary Search algorithm to solve this problem:</p>
          `,
          code: `function binarySearch(nums, target) {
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
}`,
          explanation: "The implementation maintains two pointers, left and right, and narrows down the search space by half in each iteration.",
          hint: "Remember the key components of binary search: calculating the middle index, comparing with target, and updating search boundaries. Make sure to handle the base case when the target is not found."
        };
      case 4:
      default:
        return {
          title: "Step 4: Analyze Complexity",
          content: `
            <p>Let's analyze the time and space complexity of our solution:</p>
            <ul>
              <li><strong>Time Complexity:</strong> O(log n) - In each step, we reduce the search space by half.</li>
              <li><strong>Space Complexity:</strong> O(1) - We only use a constant amount of extra space.</li>
            </ul>
            <p>The Binary Search algorithm is optimal for this problem, as searching in a sorted array can be done in logarithmic time.</p>
          `,
          explanation: "This implementation achieves the optimal O(log N) time complexity required by the problem.",
          hint: "Think about how the input size affects the number of operations. For binary search, what happens to the search space in each iteration? And how much extra memory do we need to perform the algorithm?"
        };
    }
  };
  
  const currentStepContent = getStepContent();
  
  const handlePrevious = () => {
    if (step > 1) {
      navigate(`/problems/${problemId}/solution/${step - 1}`);
      setSelectedOptionNumber(null);
      setStepCompleted(false);
      setShowHint(false);
    } else {
      navigate(`/problems/${problemId}`);
    }
  };
  
  const handleNext = () => {
    if (step < 4) {
      navigate(`/problems/${problemId}/solution/${step + 1}`);
      setSelectedOptionNumber(null);
      setStepCompleted(false);
      setShowHint(false);
    } else {
      navigate(`/problems`);
    }
  };
  
  const handleSelectOption = (optionNumber: number) => {
    setSelectedOptionNumber(optionNumber);
    // If this is step 1 or 2 and the first option is selected (which is correct in our example)
    if ((step === 1 || step === 2) && optionNumber === 1) {
      setStepCompleted(true);
    } else if (step === 1 || step === 2) {
      setStepCompleted(false);
    } else {
      // For step 3 and 4, just view the solution
      setStepCompleted(true);
    }
  };

  const toggleHint = () => {
    if (!showHint) {
      toast({
        title: "Hint revealed",
        description: "Try to solve the problem on your own before using more hints.",
      });
    }
    setShowHint(!showHint);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Step Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {steps.map((s) => (
            <div 
              key={s.id} 
              className={cn(
                "flex-1 text-center relative",
                s.id === step ? "text-primary font-semibold" : "text-muted-foreground"
              )}
            >
              <div 
                className={cn(
                  "h-2 absolute top-0 left-0 right-0",
                  s.isCompleted || s.id === step ? "bg-primary" : "bg-gray-200"
                )}
                style={{ width: "100%" }}
              ></div>
              <div className="mt-4">{`Step ${s.id}`}</div>
              <div className="text-xs mt-1 hidden sm:block">{s.title}</div>
            </div>
          ))}
        </div>
      </div>
      
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <span>{currentStepContent.title}</span>
            <div className="flex items-center space-x-2">
              {currentStepContent.hint && (
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8" 
                  onClick={toggleHint}
                >
                  <HelpCircle className="h-4 w-4" />
                  <span className="sr-only">Show hint</span>
                </Button>
              )}
              {currentStepContent.explanation && (
                <Tooltip>
                  <TooltipTrigger>
                    <InfoIcon className="h-5 w-5" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">{currentStepContent.explanation}</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none dark:prose-invert mb-6">
            <div dangerouslySetInnerHTML={{ __html: currentStepContent.content }} />
          </div>
          
          {/* Hint section */}
          {showHint && currentStepContent.hint && (
            <div className="bg-amber-50 border border-amber-200 rounded-md p-4 mb-6 dark:bg-amber-900/20 dark:border-amber-800">
              <div className="flex items-start">
                <Lightbulb className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-800 dark:text-amber-300">Hint</p>
                  <p className="text-amber-700 dark:text-amber-400">{currentStepContent.hint}</p>
                </div>
              </div>
            </div>
          )}
          
          {currentStepContent.code && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Solution Code</h3>
              <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-auto text-sm">
                <code>{currentStepContent.code}</code>
              </pre>
            </div>
          )}
          
          {currentStepContent.options && (
            <div className="mb-6 space-y-4">
              <h3 className="text-lg font-medium">Select the correct answer:</h3>
              <div className="space-y-2">
                {currentStepContent.options.map((option, index) => (
                  <div 
                    key={index}
                    className={cn(
                      "border rounded-md p-4 cursor-pointer transition-colors flex items-center justify-between",
                      selectedOptionNumber === index + 1 
                        ? "border-green-500 bg-green-50 dark:bg-green-900/20" 
                        : "hover:bg-muted/50"
                    )}
                    onClick={() => handleSelectOption(index + 1)}
                  >
                    <div className="flex items-start">
                      <div className="mr-3 rounded-full bg-muted w-6 h-6 flex items-center justify-center">
                        {index + 1}
                      </div>
                      <div>{option}</div>
                    </div>
                    {selectedOptionNumber === index + 1 && (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feedback after selection */}
          {selectedOptionNumber !== null && currentStepContent.explanation && (step === 1 || step === 2) && (
            <div className={cn(
              "p-4 border rounded-md mb-6",
              stepCompleted ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800" : "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800"
            )}>
              <div className="flex items-start">
                {stepCompleted ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                ) : (
                  <InfoIcon className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                )}
                <div>
                  <p className="font-medium">
                    {stepCompleted ? "Correct choice!" : "Not quite right"}
                  </p>
                  <p className="text-sm">
                    {currentStepContent.explanation}
                  </p>
                </div>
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
          {step > 1 ? "Previous" : "Back to Problem"}
        </Button>
        <Button 
          onClick={handleNext}
          disabled={(step === 1 || step === 2) && !stepCompleted}
        >
          {step < 4 ? "Next" : "Finish"}
        </Button>
      </div>
    </div>
  );
};

export default DSAProblemSolution;
