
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

// If this script is run directly (not imported)
if (require.main === module) {
  const args = process.argv.slice(2);
  const count = args[0] ? parseInt(args[0]) : 15;
  const includeViz = args[1] === 'viz' || args[1] === 'true';
  const complexity = args[2] ? parseFloat(args[2]) : 0.5;
  
  generateAndSaveDSAProblems(count, {
    includeVisualization: includeViz,
    complexityLevel: complexity
  });
}

export { generateAndSaveDSAProblems };
