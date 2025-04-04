
import { generateDSAProblemSet } from './dsaProblemGenerator';
import { DSAProblem } from '@/types/course';
import fs from 'fs';
import path from 'path';

/**
 * Generate DSA problems data and save to a file
 */
function generateAndSaveDSAProblems(
  count: number = 15, 
  options: { 
    complexityLevel?: number;
    includeVisualization?: boolean;
  } = {}
): void {
  const problems = generateDSAProblemSet(count, options);
  
  // Format the problems as a JavaScript export
  const fileContent = `
/**
 * Auto-generated DSA problems for the learning platform
 * Generated on: ${new Date().toISOString()}
 * Generation options: ${JSON.stringify(options)}
 */
import { DSAProblem } from '@/types/course';

export const dsaProblems: DSAProblem[] = ${JSON.stringify(problems, null, 2)};

/**
 * Helper function to find a problem by ID
 */
export function findProblemById(id: string): DSAProblem | undefined {
  return dsaProblems.find(problem => problem.id === id);
}
`;

  // Ensure the data directory exists
  const dataDir = path.resolve(__dirname, '../../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Write the file
  fs.writeFileSync(
    path.resolve(dataDir, 'dsaProblems.ts'),
    fileContent,
    'utf-8'
  );

  console.log(`✅ Generated ${problems.length} DSA problems and saved to src/data/dsaProblems.ts`);
  console.log(`   Generation options: ${JSON.stringify(options)}`);
}

/**
 * Generate a DSA problem using OpenAI API
 * This function needs to be called in a Node.js environment with access to fetch and proper API key
 */
async function generateDSAProblemWithOpenAI(
  pattern: string,
  difficulty: 'Easy' | 'Medium' | 'Hard',
  options: { 
    complexityLevel?: number;
    includeVisualization?: boolean;
  } = {}
): Promise<DSAProblem | null> {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      console.error("Missing OpenAI API key. Set OPENAI_API_KEY environment variable.");
      return null;
    }
    
    const prompt = `
Generate a complete Data Structures and Algorithms problem with the following specifications:
- Algorithm pattern: ${pattern}
- Difficulty level: ${difficulty}
- Complexity level (0-1): ${options.complexityLevel || 0.5}
- Include visualization hints: ${options.includeVisualization ? 'Yes' : 'No'}

Please format the problem following this EXACT structure:

{
  "title": "A descriptive title for the problem",
  "difficulty": "${difficulty}",
  "description": "The full problem description in HTML format, including any formulas, constraints, and context",
  "examples": "Example inputs and outputs formatted as code blocks",
  "patternHint": "A hint about using the ${pattern} pattern to solve this problem",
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
        'Authorization': `Bearer ${apiKey}`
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
      return null;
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
      return null;
    }
    
    // Generate code templates based on the problem title and pattern
    const codeTemplates = generateCodeTemplates(problemData.title, pattern);
    
    // Create the DSA problem object
    const problem: DSAProblem = {
      id: generateId(problemData.title),
      title: problemData.title,
      difficulty: problemData.difficulty,
      description: problemData.description,
      examples: problemData.examples,
      codeTemplate: problemData.solutionSteps[2]?.codeSamples?.javascript || codeTemplates.javascript,
      codeTemplates: problemData.solutionSteps[2]?.codeSamples || codeTemplates,
      language: 'javascript',
      status: 'incomplete',
      testCases: problemData.testCases || generateTestCases(problemData.description),
      patternHint: problemData.patternHint,
      solutionSteps: problemData.solutionSteps || []
    };
    
    return problem;
    
  } catch (error) {
    console.error("Error generating problem with OpenAI:", error);
    return null;
  }
}

/**
 * Generate a set of DSA problems using OpenAI API
 */
async function generateDSAProblemSetWithOpenAI(
  count: number = 5,
  options: { 
    complexityLevel?: number;
    includeVisualization?: boolean;
    apiKey?: string;
  } = {}
): Promise<DSAProblem[]> {
  const problems: DSAProblem[] = [];
  const patterns = [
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
  
  const difficulties: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];
  
  // If we have an API key in options, temporarily set it as an environment variable
  const originalApiKey = process.env.OPENAI_API_KEY;
  if (options.apiKey) {
    process.env.OPENAI_API_KEY = options.apiKey;
  }
  
  try {
    // Generate problems in parallel
    const promises = [];
    
    for (let i = 0; i < count; i++) {
      // Distribute patterns and difficulties evenly
      const patternIndex = i % patterns.length;
      const difficultyIndex = Math.floor(i / patterns.length) % difficulties.length;
      
      const promise = generateDSAProblemWithOpenAI(
        patterns[patternIndex],
        difficulties[difficultyIndex],
        {
          complexityLevel: options.complexityLevel,
          includeVisualization: options.includeVisualization
        }
      );
      
      promises.push(promise);
    }
    
    // Wait for all problems to be generated
    const results = await Promise.all(promises);
    
    // Filter out any null results
    for (const problem of results) {
      if (problem) {
        problems.push(problem);
      }
    }
    
    return problems;
  } finally {
    // Restore original API key
    if (options.apiKey) {
      process.env.OPENAI_API_KEY = originalApiKey;
    }
  }
}

/**
 * Save a set of problems generated with OpenAI to a file
 */
async function generateAndSaveProblemSetWithOpenAI(
  count: number = 5,
  options: { 
    complexityLevel?: number;
    includeVisualization?: boolean;
    apiKey?: string;
  } = {}
): Promise<void> {
  console.log(`🚀 Generating ${count} DSA problems using OpenAI...`);
  
  const problems = await generateDSAProblemSetWithOpenAI(count, options);
  
  // Format the problems as a JavaScript export
  const fileContent = `
/**
 * Auto-generated DSA problems using OpenAI
 * Generated on: ${new Date().toISOString()}
 * Generation options: ${JSON.stringify(options)}
 */
import { DSAProblem } from '@/types/course';

export const dsaProblems: DSAProblem[] = ${JSON.stringify(problems, null, 2)};

/**
 * Helper function to find a problem by ID
 */
export function findProblemById(id: string): DSAProblem | undefined {
  return dsaProblems.find(problem => problem.id === id);
}
`;

  // Ensure the data directory exists
  const dataDir = path.resolve(__dirname, '../../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Write the file
  fs.writeFileSync(
    path.resolve(dataDir, 'dsaProblems.ts'),
    fileContent,
    'utf-8'
  );

  console.log(`✅ Generated ${problems.length} DSA problems using OpenAI and saved to src/data/dsaProblems.ts`);
  console.log(`   Generation options: ${JSON.stringify(options)}`);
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
 * Save a set of problems generated with OpenAI to a file
 */
async function generateAndSaveProblemSetWithOpenAI(
  count: number = 5,
  options: { 
    complexityLevel?: number;
    includeVisualization?: boolean;
  } = {}
): Promise<void> {
  console.log(`🚀 Generating ${count} DSA problems using OpenAI...`);
  
  const problems = await generateDSAProblemSetWithOpenAI(count, options);
  
  // Format the problems as a JavaScript export
  const fileContent = `
/**
 * Auto-generated DSA problems using OpenAI
 * Generated on: ${new Date().toISOString()}
 * Generation options: ${JSON.stringify(options)}
 */
import { DSAProblem } from '@/types/course';

export const dsaProblems: DSAProblem[] = ${JSON.stringify(problems, null, 2)};

/**
 * Helper function to find a problem by ID
 */
export function findProblemById(id: string): DSAProblem | undefined {
  return dsaProblems.find(problem => problem.id === id);
}
`;

  // Ensure the data directory exists
  const dataDir = path.resolve(__dirname, '../../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Write the file
  fs.writeFileSync(
    path.resolve(dataDir, 'dsaProblems.ts'),
    fileContent,
    'utf-8'
  );

  console.log(`✅ Generated ${problems.length} DSA problems using OpenAI and saved to src/data/dsaProblems.ts`);
  console.log(`   Generation options: ${JSON.stringify(options)}`);
}

// If this script is run directly (not imported)
if (require.main === module) {
  const args = process.argv.slice(2);
  const count = args[0] ? parseInt(args[0]) : 15;
  const includeViz = args[1] === 'viz' || args[1] === 'true';
  const complexity = args[2] ? parseFloat(args[2]) : 0.5;
  const useOpenAI = args[3] === 'openai' || args[3] === 'true';
  
  if (useOpenAI) {
    generateAndSaveProblemSetWithOpenAI(count, {
      includeVisualization: includeViz,
      complexityLevel: complexity
    });
  } else {
    generateAndSaveDSAProblems(count, {
      includeVisualization: includeViz,
      complexityLevel: complexity
    });
  }
}

export { 
  generateAndSaveDSAProblems,
  generateDSAProblemWithOpenAI,
  generateDSAProblemSetWithOpenAI,
  generateAndSaveProblemSetWithOpenAI,
  generateDSAProblemsWithAI
};
