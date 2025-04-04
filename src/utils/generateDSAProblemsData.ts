
import { generateDSAProblemSet } from './dsaProblemGenerator';
import { DSAProblem } from '@/types/course';

/**
 * Helper functions for problem generation
 */
function generateId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function generateCodeTemplates(title: string, pattern: string): Record<string, string> {
  return {
    javascript: `/**
 * Problem: ${title}
 * Pattern: ${pattern}
 */
function solution(params) {
  // Your solution here
  
  return result;
}`,
    python: `"""
Problem: ${title}
Pattern: ${pattern}
"""
def solution(params):
    # Your solution here
    
    return result`,
    java: `/**
 * Problem: ${title}
 * Pattern: ${pattern}
 */
class Solution {
    public Result solution(Params params) {
        // Your solution here
        
        return result;
    }
}`
  };
}

function generateTestCases(description: string): { input: string; expectedOutput: string }[] {
  // Simple example test cases generator
  return [
    {
      input: "Example Input 1",
      expectedOutput: "Example Output 1"
    },
    {
      input: "Example Input 2",
      expectedOutput: "Example Output 2"
    }
  ];
}

/**
 * Client-side function to generate DSA problems with OpenAI
 * This is a version that can be called from the browser
 */
export async function generateDSAProblemsWithAI(
  count: number = 1,
  options: {
    complexityLevel?: number;
    includeVisualization?: boolean;
    pattern?: string;
    difficulty?: 'Easy' | 'Medium' | 'Hard';
    apiKey: string;
  }
): Promise<DSAProblem[]> {
  if (!options.apiKey) {
    throw new Error("API key is required");
  }
  
  const patterns = options.pattern ? [options.pattern] : [
    'Binary Search',
    'Two Pointers',
    'Sliding Window',
    'Depth-First Search',
    'Breadth-First Search',
    'Dynamic Programming',
    'Backtracking',
    'Greedy Algorithms',
    'Hash Table'
  ];
  
  const difficulties: ('Easy' | 'Medium' | 'Hard')[] = options.difficulty 
    ? [options.difficulty] 
    : ['Easy', 'Medium', 'Hard'];
  
  const problems: DSAProblem[] = [];
  
  for (let i = 0; i < count; i++) {
    // Distribute patterns and difficulties evenly
    const patternIndex = i % patterns.length;
    const difficultyIndex = i % difficulties.length;
    
    try {
      const prompt = `
Generate a complete Data Structures and Algorithms problem with the following specifications:
- Algorithm pattern: ${patterns[patternIndex]}
- Difficulty level: ${difficulties[difficultyIndex]}
- Complexity level (0-1): ${options.complexityLevel || 0.5}
- Include visualization hints: ${options.includeVisualization ? 'Yes' : 'No'}

Please format the problem following this EXACT structure:

{
  "title": "A descriptive title for the problem",
  "difficulty": "${difficulties[difficultyIndex]}",
  "description": "The full problem description in HTML format, including any formulas, constraints, and context",
  "examples": "Example inputs and outputs formatted as code blocks",
  "patternHint": "A hint about using the ${patterns[patternIndex]} pattern to solve this problem",
  "testCases": [
    {
      "input": "Test case input value 1",
      "expectedOutput": "Expected output value 1"
    },
    {
      "input": "Test case input value 2",
      "expectedOutput": "Expected output value 2"
    }
  ],
  "solutionSteps": [
    {
      "stepNumber": 1,
      "title": "Step 1: Identify the Pattern",
      "content": "HTML formatted content explaining the first step",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "explanation": "Explanation of why the correct option is right",
      "hint": "A hint to guide understanding",
      "isInteractive": true
    },
    {
      "stepNumber": 2,
      "title": "Step 2: Plan the Approach",
      "content": "HTML formatted content explaining the second step",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "explanation": "Explanation of why the correct option is right",
      "hint": "A hint to guide understanding",
      "isInteractive": true
    },
    {
      "stepNumber": 3,
      "title": "Step 3: Implement Solution",
      "content": "HTML formatted content explaining the implementation step",
      "explanation": "Detailed explanation of the implementation approach",
      "hint": "Implementation hints",
      "codeSamples": {
        "javascript": "// JavaScript implementation...",
        "python": "# Python implementation...",
        "java": "// Java implementation..."
      }
    }
  ]
}

Make sure:
1. The problem is realistic, challenging, and clearly explained
2. The HTML format in description and content fields is valid
3. The step descriptions are educational and help learners understand the algorithm pattern
4. All options for interactive steps are plausible but only one is correct
5. Test cases cover edge cases and normal cases
6. Each solution step builds logically on the previous one
7. The code samples are syntactically correct and implement the solution

Provide the output as a valid JSON object with no additional text or formatting.
`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${options.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'You are an expert in data structures and algorithms, creating educational content.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2500
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error("OpenAI API error:", data);
        continue;
      }
      
      const generatedContent = data.choices[0].message.content;
      let problemData: any;
      
      try {
        // Extract JSON from the response
        const jsonMatch = generatedContent.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          problemData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("No valid JSON found in response");
        }
      } catch (error) {
        console.error("Failed to parse LLM response:", error);
        console.log("Raw response:", generatedContent);
        continue;
      }
      
      // Generate code templates based on the problem title and pattern
      const codeTemplates = {
        javascript: problemData.solutionSteps[2]?.codeSamples?.javascript || 
          `function solution(params) {\n  // Your solution here\n  \n  return result;\n}`,
        python: problemData.solutionSteps[2]?.codeSamples?.python || 
          `def solution(params):\n    # Your solution here\n    \n    return result`,
        java: problemData.solutionSteps[2]?.codeSamples?.java || 
          `class Solution {\n    public Result solution(Params params) {\n        // Your solution here\n        \n        return result;\n    }\n}`
      };
      
      // Create a unique ID based on the problem title
      const id = problemData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      
      // Create the DSA problem object
      const problem: DSAProblem = {
        id,
        title: problemData.title,
        difficulty: problemData.difficulty,
        description: problemData.description,
        examples: problemData.examples,
        codeTemplate: problemData.solutionSteps[2]?.codeSamples?.javascript || codeTemplates.javascript,
        codeTemplates,
        language: 'javascript',
        status: 'incomplete',
        testCases: problemData.testCases || [
          { input: "Example Input", expectedOutput: "Example Output" }
        ],
        patternHint: problemData.patternHint,
        solutionSteps: problemData.solutionSteps || []
      };
      
      problems.push(problem);
      
    } catch (error) {
      console.error("Error generating problem with OpenAI:", error);
    }
  }
  
  return problems;
}

/**
 * Export helper functions that can be used client-side
 */
export {
  generateId,
  generateCodeTemplates,
  generateTestCases
};
