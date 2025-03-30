
import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface TestCase {
  input: string;
  expectedOutput: string;
}

interface TestCasesProps {
  testCases: TestCase[];
  testResults: Array<{
    passed: boolean;
  }>;
}

const TestCases: React.FC<TestCasesProps> = ({ testCases, testResults }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">Test Cases</h3>
      
      <div className="border rounded-lg overflow-hidden">
        <div className="flex p-3 border-b bg-muted/50">
          {Array.from({ length: Math.min(6, testCases.length) }).map((_, index) => (
            <div key={index} className="flex items-center gap-1 mr-4">
              {testResults[index]?.passed ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <XCircle className="h-4 w-4 text-gray-400" />
              )}
              <span>Case {index + 1}</span>
            </div>
          ))}
        </div>
        
        <div className="p-4">
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Input</h4>
            <pre className="bg-muted p-3 rounded-md overflow-auto text-sm">
              {testCases[0]?.input || "No input provided"}
            </pre>
          </div>
          
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Expected Output</h4>
            <pre className="bg-muted p-3 rounded-md overflow-auto text-sm">
              {testCases[0]?.expectedOutput || "No expected output provided"}
            </pre>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2">Your Output</h4>
            <pre className="bg-muted p-3 rounded-md overflow-auto text-sm">
              {testResults[0]?.passed ? testCases[0]?.expectedOutput : "No output yet"}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestCases;
