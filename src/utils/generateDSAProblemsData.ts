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

Return the result as a JSON object with the following structure:
{
  "title": "Problem title",
  "difficulty": "${difficulty}",
  "description": "Full HTML description of the problem",
  "examples": "Example inputs and outputs",
  "patternHint": "A hint about using the ${pattern} pattern",
  "testCases": [
    {
      "input": "Example input 1",
      "expectedOutput": "Example output 1"
    },
    {
      "input": "Example input 2",
      "expectedOutput": "Example output 2"
    }
  ],
  "solutionSteps": [
    {
      "stepNumber": 1,
      "title": "Step 1 title",
      "content": "Step 1 content in HTML format",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "explanation": "Explanation for correct choice",
      "hint": "Hint for this step",
      "isInteractive": true
    }
  ]
}

Make sure the problem is realistic, clearly explained, and suitable for the specified difficulty level.
For the code template, include placeholders and comments to guide the student.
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
      codeTemplate: codeTemplates.javascript,
      codeTemplates,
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
function generateTestCases(problemDescription: string): { input: string; expectedOutput: string }[] {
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
 * Generate a set of DSA problems using OpenAI API
 */
async function generateDSAProblemSetWithOpenAI(
  count: number = 5,
  options: { 
    complexityLevel?: number;
    includeVisualization?: boolean;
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
  
  // Generate problems in parallel
  const promises = [];
  
  for (let i = 0; i < count; i++) {
    // Distribute patterns and difficulties evenly
    const patternIndex = i % patterns.length;
    const difficultyIndex = Math.floor(i / patterns.length) % difficulties.length;
    
    const promise = generateDSAProblemWithOpenAI(
      patterns[patternIndex],
      difficulties[difficultyIndex],
      options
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
  generateAndSaveProblemSetWithOpenAI
};
