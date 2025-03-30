
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { findProblemById } from '@/data/dsaProblems';
import StepProgress from './StepProgress';
import StepContent from './StepContent';
import NavigationButtons from './NavigationButtons';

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
      <StepProgress steps={steps} currentStep={step} />
      
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle>
            {currentStepContent.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <StepContent
            title={currentStepContent.title}
            content={currentStepContent.content}
            options={currentStepContent.options}
            code={currentStepContent.code}
            explanation={currentStepContent.explanation}
            hint={currentStepContent.hint}
            selectedOptionNumber={selectedOptionNumber}
            onSelectOption={handleSelectOption}
            stepCompleted={stepCompleted}
            showHint={showHint}
            step={step}
            toggleHint={toggleHint}
          />
        </CardContent>
      </Card>
      
      <NavigationButtons
        step={step}
        isNextDisabled={(step === 1 || step === 2) && !stepCompleted}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
};

export default DSAProblemSolution;
