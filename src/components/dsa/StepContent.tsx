
import React from 'react';
import { Button } from '@/components/ui/button';
import MultipleChoiceOptions from './MultipleChoiceOptions';
import SolutionFeedback from './SolutionFeedback';
import HintBox from './HintBox';

export interface StepContentProps {
  title: string;
  content: string;
  options?: string[];
  code?: string;
  explanation?: string;
  hint?: string;
  selectedOptionNumber: number | null;
  onSelectOption: (optionNumber: number) => void;
  stepCompleted: boolean;
  showHint: boolean;
  step: number;
  toggleHint: () => void;
}

const StepContent: React.FC<StepContentProps> = ({
  content,
  options,
  code,
  explanation,
  hint,
  selectedOptionNumber,
  onSelectOption,
  stepCompleted,
  showHint,
  step,
  toggleHint
}) => {
  return (
    <div className="space-y-6">
      <div 
        className="prose prose-slate dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
      />
      
      {/* Multiple Choice Questions for Steps 1 & 2 */}
      {options && (step === 1 || step === 2) && (
        <MultipleChoiceOptions
          options={options}
          selectedOptionNumber={selectedOptionNumber}
          onSelectOption={onSelectOption}
        />
      )}
      
      {/* Code Example for Step 3 */}
      {code && step === 3 && (
        <div className="mt-4">
          <pre className="bg-slate-800 text-slate-100 p-4 rounded-md overflow-auto">
            <code>{code}</code>
          </pre>
        </div>
      )}
      
      {/* Explanation */}
      {explanation && selectedOptionNumber !== null && (
        <SolutionFeedback 
          isCorrect={(step === 1 || step === 2) ? selectedOptionNumber === 1 : true} 
          explanation={explanation} 
        />
      )}
      
      {/* Hint Toggle */}
      {hint && (
        <div className="mt-4">
          <Button variant="outline" onClick={toggleHint}>
            {showHint ? "Hide Hint" : "Show Hint"}
          </Button>
          
          {showHint && (
            <HintBox hint={hint} />
          )}
        </div>
      )}
    </div>
  );
};

export default StepContent;
