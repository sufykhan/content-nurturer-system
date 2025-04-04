import { DSAProblem, SolutionStep, TestCase } from '@/types/course';

// Difficulty levels for problems
type Difficulty = 'Easy' | 'Medium' | 'Hard';

// Advanced options for problem generation
interface GenerationOptions {
  complexityLevel?: number;  // 0 to 1, affects the complexity of solutions
  includeVisualization?: boolean; // Whether to include visualization hints
}

// Languages supported for code templates
const SUPPORTED_LANGUAGES = ['javascript', 'python', 'java', 'cpp', 'c'];

// Problem patterns with descriptions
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

/**
 * Generates a unique ID based on the problem title
 */
function generateId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Creates code templates for different programming languages
 */
function generateCodeTemplates(problem: string, pattern: string): Record<string, string> {
  const templates: Record<string, string> = {};
  
  // JavaScript template
  templates.javascript = `/**
 * Problem: ${problem}
 * Pattern: ${pattern}
 * 
 * @param {*} params - Input parameters based on the problem
 * @return {*} - Solution result
 */
function solution(params) {
  // Your solution here
  
  return result;
}`;

  // Python template
  templates.python = `"""
Problem: ${problem}
Pattern: ${pattern}

Args:
    params: Input parameters based on the problem
Returns:
    Solution result
"""
def solution(params):
    # Your solution here
    
    return result`;

  // Java template
  templates.java = `/**
 * Problem: ${problem}
 * Pattern: ${pattern}
 */
class Solution {
    /**
     * @param params Input parameters based on the problem
     * @return Solution result
     */
    public Result solution(Params params) {
        // Your solution here
        
        return result;
    }
}`;

  // C++ template
  templates.cpp = `/**
 * Problem: ${problem}
 * Pattern: ${pattern}
 */
class Solution {
public:
    /**
     * @param params Input parameters based on the problem
     * @return Solution result
     */
    Result solution(Params params) {
        // Your solution here
        
        return result;
    }
};`;

  // C template
  templates.c = `/**
 * Problem: ${problem}
 * Pattern: ${pattern}
 *
 * @param params Input parameters based on the problem
 * @return Solution result
 */
Result solution(Params params) {
    // Your solution here
    
    return result;
}`;

  return templates;
}

/**
 * Generates test cases for a problem
 */
function generateTestCases(problemDescription: string): TestCase[] {
  // In a real implementation, you would use an LLM to generate appropriate test cases
  // This is a simplified version that creates dummy test cases
  return [
    {
      input: "Example Input 1",
      expectedOutput: "Example Output 1"
    },
    {
      input: "Example Input 2",
      expectedOutput: "Example Output 2"
    },
    {
      input: "Example Input 3",
      expectedOutput: "Example Output 3"
    }
  ];
}

/**
 * Generates solution steps for a problem with optional customization
 */
function generateSolutionSteps(
  problemTitle: string, 
  pattern: string,
  options: GenerationOptions = {}
): SolutionStep[] {
  const { complexityLevel = 0.5, includeVisualization = false } = options;
  
  // Determine step count based on complexity level
  const stepCount = complexityLevel < 0.3 ? 3 : 
                    complexityLevel < 0.7 ? 4 : 5;
  
  // Basic steps that are always included
  const baseSteps: SolutionStep[] = [
    {
      stepNumber: 1,
      title: "Step 1: Identify the Pattern",
      content: `
        <p>Based on the problem description, which algorithm pattern would be most efficient to solve "${problemTitle}"?</p>
        ${includeVisualization ? `<div class="viz-container p-4 bg-muted rounded-md my-4">
          <p class="text-sm text-muted-foreground">Pattern visualization will appear here</p>
        </div>` : ''}
      `,
      options: [
        pattern,
        "Brute Force",
        "Greedy Algorithm",
        "Dynamic Programming"
      ],
      explanation: `[FEEDBACK] For "${problemTitle}", the ${pattern} approach provides an efficient solution because it allows us to ${getPatternDescription(pattern)}.`,
      hint: `Think about how ${pattern} could help optimize the solution for this specific problem.`,
      isInteractive: true
    },
    {
      stepNumber: 2,
      title: "Step 2: Plan the Approach",
      content: `
        <p>What key strategy should we use to implement the ${pattern} for "${problemTitle}"?</p>
        ${includeVisualization ? `<div class="viz-container p-4 bg-muted rounded-md my-4">
          <p class="text-sm text-muted-foreground">Strategy visualization will appear here</p>
        </div>` : ''}
      `,
      options: [
        "Implement the standard template with proper boundary checks",
        "Use a variant with additional data structures",
        "Combine with another algorithm for optimization",
        "Use a recursive approach"
      ],
      explanation: `[FEEDBACK] The standard template with proper boundary checks works well for most ${pattern} problems, including "${problemTitle}".`,
      hint: `Consider the edge cases and boundary conditions specific to this problem.`,
      isInteractive: true
    }
  ];
  
  // Add implementation step
  baseSteps.push({
    stepNumber: 3,
    title: "Step 3: Implement Solution",
    content: `
      <p>Now, let's implement the solution to solve "${problemTitle}" using the ${pattern} approach:</p>
      ${includeVisualization ? `<div class="viz-container p-4 bg-muted rounded-md my-4">
        <p class="text-sm text-muted-foreground">Code visualization will appear here</p>
      </div>` : ''}
    `,
    codeSamples: generateCodeTemplates(problemTitle, pattern),
    explanation: `The implementation above uses ${pattern} to solve "${problemTitle}" efficiently.`,
    hint: `Pay attention to the initialization of variables and loop conditions.`
  });
  
  // For higher complexity, add optimization step
  if (complexityLevel >= 0.3) {
    baseSteps.push({
      stepNumber: baseSteps.length + 1,
      title: `Step ${baseSteps.length + 1}: Analyze Complexity`,
      content: `
        <p>Let's analyze the time and space complexity of our ${pattern} solution for "${problemTitle}":</p>
        <ul>
          <li><strong>Time Complexity:</strong> ${getTimeComplexity(pattern)}</li>
          <li><strong>Space Complexity:</strong> ${getSpaceComplexity(pattern)}</li>
        </ul>
        <p>Understanding these complexities helps us evaluate the efficiency of our solution in different scenarios.</p>
      `,
      explanation: `The ${pattern} approach for "${problemTitle}" achieves ${getTimeComplexity(pattern)} time complexity, which is optimal for this type of problem.`,
      hint: `Consider how the problem constraints affect the worst-case performance.`
    });
  }
  
  // For highest complexity, add optimization & edge cases step
  if (complexityLevel >= 0.7) {
    baseSteps.push({
      stepNumber: baseSteps.length + 1,
      title: `Step ${baseSteps.length + 1}: Optimize & Handle Edge Cases`,
      content: `
        <p>Let's optimize our solution and handle edge cases for "${problemTitle}":</p>
        <ul>
          <li><strong>Edge Case 1:</strong> Empty input</li>
          <li><strong>Edge Case 2:</strong> Single element input</li>
          <li><strong>Edge Case 3:</strong> Duplicates in input</li>
        </ul>
        ${includeVisualization ? `<div class="viz-container p-4 bg-muted rounded-md my-4">
          <p class="text-sm text-muted-foreground">Optimization visualization will appear here</p>
        </div>` : ''}
      `,
      explanation: `Handling these edge cases ensures our ${pattern} solution for "${problemTitle}" is robust and production-ready.`,
      hint: `Think about what could go wrong with unusual inputs.`
    });
  }
  
  return baseSteps;
}

/**
 * Helper function to get a description for a pattern
 */
function getPatternDescription(pattern: string): string {
  const descriptions: Record<string, string> = {
    'Binary Search': 'efficiently find elements in sorted arrays with logarithmic time complexity',
    'Two Pointers': 'process arrays or sequences with two position references to avoid nested loops',
    'Sliding Window': 'process consecutive subarrays or substrings efficiently',
    'Depth-First Search': 'explore paths to their full depth before backtracking',
    'Breadth-First Search': 'explore all neighbors at the current depth before moving to the next level',
    'Dynamic Programming': 'solve complex problems by breaking them down into simpler subproblems',
    'Backtracking': 'find all (or some) solutions to computational problems by incrementally building candidates',
    'Greedy Algorithms': 'make locally optimal choices at each stage with the hope of finding a global optimum',
    'Divide and Conquer': 'break down problems into smaller subproblems, solve them, and combine their solutions',
    'Graph Algorithms': 'process relationships between entities represented as vertices and edges',
    'Union Find': 'track a set of elements partitioned into multiple disjoint subsets',
    'Trie': 'efficiently store and retrieve keys in a dataset of strings',
    'Heap': 'maintain the minimum or maximum value in a collection efficiently',
    'Hash Table': 'map keys to values for highly efficient lookup operations'
  };
  
  return descriptions[pattern] || 'apply the right algorithmic approach';
}

/**
 * Helper function to get time complexity for a pattern
 */
function getTimeComplexity(pattern: string): string {
  const complexities: Record<string, string> = {
    'Binary Search': 'O(log n)',
    'Two Pointers': 'O(n)',
    'Sliding Window': 'O(n)',
    'Depth-First Search': 'O(V + E) where V is vertices and E is edges',
    'Breadth-First Search': 'O(V + E) where V is vertices and E is edges',
    'Dynamic Programming': 'Varies, typically O(n²) or O(n*m)',
    'Backtracking': 'Often exponential, O(b^d) where b is branching factor and d is depth',
    'Greedy Algorithms': 'Varies, typically O(n log n) due to sorting',
    'Divide and Conquer': 'Often O(n log n)',
    'Graph Algorithms': 'Varies based on the specific algorithm',
    'Union Find': 'O(α(n)) where α is the inverse Ackermann function',
    'Trie': 'O(m) where m is key length',
    'Heap': 'O(log n) for insertions and extractions',
    'Hash Table': 'O(1) average case, O(n) worst case'
  };
  
  return complexities[pattern] || 'Depends on the specific implementation';
}

/**
 * Helper function to get space complexity for a pattern
 */
function getSpaceComplexity(pattern: string): string {
  const complexities: Record<string, string> = {
    'Binary Search': 'O(1) for iterative, O(log n) for recursive',
    'Two Pointers': 'O(1)',
    'Sliding Window': 'O(1) or O(k) where k is window size',
    'Depth-First Search': 'O(h) where h is maximum depth of recursion',
    'Breadth-First Search': 'O(w) where w is maximum width of the tree',
    'Dynamic Programming': 'Varies, typically O(n) or O(n*m)',
    'Backtracking': 'O(n) where n is the maximum depth of the recursion',
    'Greedy Algorithms': 'Typically O(1)',
    'Divide and Conquer': 'Varies, often O(log n) for recursion stack',
    'Graph Algorithms': 'Varies, typically O(V) where V is number of vertices',
    'Union Find': 'O(n)',
    'Trie': 'O(n*m) where n is number of keys and m is average key length',
    'Heap': 'O(n)',
    'Hash Table': 'O(n)'
  };
  
  return complexities[pattern] || 'Depends on the specific implementation';
}

/**
 * Generates a complete DSA problem with customization options
 */
export function generateDSAProblem(
  title: string, 
  difficulty: Difficulty,
  pattern: string,
  description: string,
  examples: string,
  options: GenerationOptions = {}
): DSAProblem {
  const id = generateId(title);
  const codeTemplates = generateCodeTemplates(title, pattern);
  const testCases = generateTestCases(description);
  const solutionSteps = generateSolutionSteps(title, pattern, options);
  
  return {
    id,
    title,
    difficulty,
    description,
    examples,
    codeTemplate: codeTemplates.javascript,
    codeTemplates,
    language: 'javascript',
    status: 'incomplete',
    testCases,
    patternHint: `This problem can be efficiently solved using the ${pattern} pattern.`,
    solutionSteps
  };
}

/**
 * Generate a full set of DSA problems with more tailored options
 */
export function generateDSAProblemSet(count: number = 15, options: GenerationOptions = {}): DSAProblem[] {
  // In a real implementation, you would use an LLM API to generate these
  // This is a simplified version with predefined problems
  
  const problems: DSAProblem[] = [
    generateDSAProblem(
      "Binary Search in Sorted Array",
      "Easy",
      "Binary Search",
      `<p>Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.</p>
       <p>You must write an algorithm with O(log n) runtime complexity.</p>`,
      "Input: nums = [1,3,5,6], target = 5\nOutput: 2",
      options
    ),
    generateDSAProblem(
      "Longest Substring Without Repeating Characters",
      "Medium",
      "Sliding Window",
      `<p>Given a string s, find the length of the longest substring without repeating characters.</p>`,
      "Input: s = \"abcabcbb\"\nOutput: 3\nExplanation: The answer is \"abc\", with the length of 3.",
      options
    ),
    generateDSAProblem(
      "Two Sum",
      "Easy",
      "Hash Table",
      `<p>Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.</p>
       <p>You may assume that each input would have exactly one solution, and you may not use the same element twice.</p>`,
      "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].",
      options
    )
  ];
  
  // Add more problems to reach the desired count with balanced distribution
  const patterns = PROBLEM_PATTERNS;
  const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];
  
  while (problems.length < count) {
    // Ensure diverse distribution of patterns and difficulties
    const patternIndex = problems.length % patterns.length;
    const difficultyIndex = Math.floor(problems.length / patterns.length) % difficulties.length;
    
    const title = `${patterns[patternIndex]} Problem ${problems.length + 1}`;
    const difficulty = difficulties[difficultyIndex];
    const pattern = patterns[patternIndex];
    const description = `<p>This is a problem that demonstrates the ${pattern} technique. Implement a solution that solves it efficiently.</p>`;
    const examples = `Input: example\nOutput: solution\nExplanation: This is how the solution works.`;
    
    // Adjust complexity based on difficulty
    const complexityLevel = difficulty === 'Easy' ? 0.3 : 
                           difficulty === 'Medium' ? 0.6 : 0.9;
    
    const adjustedOptions = {
      ...options,
      complexityLevel
    };
    
    problems.push(generateDSAProblem(title, difficulty, pattern, description, examples, adjustedOptions));
  }
  
  return problems;
}

/**
 * Export a function to generate and save problems
 */
export function generateAndSaveProblemSet(count: number = 15, options: GenerationOptions = {}): DSAProblem[] {
  const problems = generateDSAProblemSet(count, options);
  
  // In a real implementation, you would save these to a database or file
  console.log(`Generated ${problems.length} DSA problems with the following options:`, options);
  
  return problems;
}
