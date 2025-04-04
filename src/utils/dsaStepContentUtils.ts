
import { findProblemById } from '@/data/dsaProblems';
import { SolutionStep, StepContentData } from '@/types/course';

export function getStepContent(
  problemId: string,
  step: number, 
  selectedOptionNumber: number | null,
  language: string = 'javascript'
): StepContentData {
  const problem = findProblemById(problemId);
  
  if (!problem) {
    return defaultStepContent(step, selectedOptionNumber);
  }
  
  // Find the appropriate step for this problem
  const solutionStep = problem.solutionSteps.find(s => s.stepNumber === step);
  
  if (!solutionStep) {
    return defaultStepContent(step, selectedOptionNumber);
  }
  
  // Handle code samples for different languages if available
  let code = solutionStep.code;
  if (solutionStep.codeSamples && solutionStep.codeSamples[language]) {
    code = solutionStep.codeSamples[language];
  }
  
  // Return the step content with potentially personalized explanation based on user's choice
  return {
    title: solutionStep.title,
    content: solutionStep.content,
    options: solutionStep.options,
    code: code,
    codeSamples: solutionStep.codeSamples,
    explanation: selectedOptionNumber !== null && solutionStep.explanation 
      ? personalizeExplanation(solutionStep.explanation, selectedOptionNumber, step)
      : solutionStep.explanation,
    hint: solutionStep.hint
  };
}

// Helper function to personalize explanations based on user selections
function personalizeExplanation(
  explanation: string, 
  selectedOption: number,
  step: number
): string {
  // For steps 1 & 2, we're considering option 1 as correct (per the original implementation)
  if ((step === 1 || step === 2) && selectedOption === 1) {
    return explanation.replace('[FEEDBACK]', 'Correct!');
  } else if (step === 1 || step === 2) {
    return explanation.replace('[FEEDBACK]', 'Not quite right.');
  }
  
  return explanation;
}

// Fallback default content for steps
function defaultStepContent(
  step: number, 
  selectedOptionNumber: number | null
): StepContentData {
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
          <p>Which approach would be most appropriate for this problem?</p>
        `,
        options: [
          "Template I: Basic Approach",
          "Template II: With Pre-processing",
          "Template III: With Post-processing",
          "Template IV: Advanced Technique"
        ],
        explanation: selectedOptionNumber === 1 
          ? "Correct! The basic template is sufficient for this problem."
          : "The basic template works well for straightforward implementations of this algorithm.",
        hint: "Consider what you're trying to accomplish. Is it a direct application or something more complex?"
      };
    case 3:
      return {
        title: "Step 3: Implement Solution",
        content: `<p>Now, let's implement the solution to solve this problem:</p>`,
        code: `// Basic implementation in JavaScript
function solve(input) {
  // Implementation details would go here
  return result;
}`,
        explanation: "The implementation details depend on the specific problem being solved.",
        hint: "Remember the key components of the algorithm and ensure you handle edge cases."
      };
    case 4:
    default:
      return {
        title: "Step 4: Analyze Complexity",
        content: `
          <p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> Depends on the algorithm used.</li>
            <li><strong>Space Complexity:</strong> Depends on the data structures used.</li>
          </ul>
        `,
        explanation: "Understanding complexity is crucial for optimizing solutions.",
        hint: "Think about how the input size affects the number of operations and memory usage."
      };
  }
}
