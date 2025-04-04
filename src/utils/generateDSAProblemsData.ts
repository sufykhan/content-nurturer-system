
import { generateDSAProblemSet } from './dsaProblemGenerator';
import { DSAProblem } from '@/types/course';
import fs from 'fs';
import path from 'path';

/**
 * Generate DSA problems data and save to a file
 */
function generateAndSaveDSAProblems(count: number = 15): void {
  const problems = generateDSAProblemSet(count);
  
  // Format the problems as a JavaScript export
  const fileContent = `
/**
 * Auto-generated DSA problems for the learning platform
 * Generated on: ${new Date().toISOString()}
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
}

// If this script is run directly (not imported)
if (require.main === module) {
  const count = process.argv[2] ? parseInt(process.argv[2]) : 15;
  generateAndSaveDSAProblems(count);
}

export { generateAndSaveDSAProblems };
