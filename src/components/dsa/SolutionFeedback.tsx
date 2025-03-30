
import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, InfoIcon } from 'lucide-react';

interface SolutionFeedbackProps {
  isCorrect: boolean;
  explanation: string;
}

const SolutionFeedback: React.FC<SolutionFeedbackProps> = ({ isCorrect, explanation }) => {
  return (
    <div className={cn(
      "p-4 border rounded-md mb-6",
      isCorrect ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800" : "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800"
    )}>
      <div className="flex items-start">
        {isCorrect ? (
          <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
        ) : (
          <InfoIcon className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
        )}
        <div>
          <p className="font-medium">
            {isCorrect ? "Correct choice!" : "Not quite right"}
          </p>
          <p className="text-sm">
            {explanation}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SolutionFeedback;
