
import React from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { HelpCircle, InfoIcon } from 'lucide-react';
import HintBox from './HintBox';
import MultipleChoiceOptions from './MultipleChoiceOptions';
import SolutionFeedback from './SolutionFeedback';
import { toast } from '@/components/ui/use-toast';

interface StepContentProps {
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
  toggleHint: () => void; // Added the missing toggleHint prop
}

const StepContent: React.FC<StepContentProps> = ({
  title,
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
  toggleHint,
}) => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span>{title}</span>
        <div className="flex items-center space-x-2">
          {hint && (
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8" 
              onClick={toggleHint}
            >
              <HelpCircle className="h-4 w-4" />
              <span className="sr-only">Show hint</span>
            </Button>
          )}
          {explanation && (
            <Tooltip>
              <TooltipTrigger>
                <InfoIcon className="h-5 w-5" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">{explanation}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
      
      <div className="prose max-w-none dark:prose-invert mb-6">
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>
      
      {/* Hint section */}
      {showHint && hint && <HintBox hint={hint} />}
      
      {code && (
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-2">Solution Code</h3>
          <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-auto text-sm">
            <code>{code}</code>
          </pre>
        </div>
      )}
      
      {options && (
        <MultipleChoiceOptions 
          options={options}
          selectedOptionNumber={selectedOptionNumber}
          onSelectOption={onSelectOption}
        />
      )}

      {/* Feedback after selection */}
      {selectedOptionNumber !== null && explanation && (step === 1 || step === 2) && (
        <SolutionFeedback 
          isCorrect={stepCompleted}
          explanation={explanation}
        />
      )}
    </div>
  );
};

export default StepContent;
