
import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';

interface MultipleChoiceOptionsProps {
  options: string[];
  selectedOptionNumber: number | null;
  onSelectOption: (optionNumber: number) => void;
}

const MultipleChoiceOptions: React.FC<MultipleChoiceOptionsProps> = ({
  options,
  selectedOptionNumber,
  onSelectOption
}) => {
  return (
    <div className="mb-6 space-y-4">
      <h3 className="text-lg font-medium">Select the correct answer:</h3>
      <div className="space-y-2">
        {options.map((option, index) => (
          <div 
            key={index}
            className={cn(
              "border rounded-md p-4 cursor-pointer transition-colors flex items-center justify-between",
              selectedOptionNumber === index + 1 
                ? "border-green-500 bg-green-50 dark:bg-green-900/20" 
                : "hover:bg-muted/50"
            )}
            onClick={() => onSelectOption(index + 1)}
          >
            <div className="flex items-start">
              <div className="mr-3 rounded-full bg-muted w-6 h-6 flex items-center justify-center">
                {index + 1}
              </div>
              <div>{option}</div>
            </div>
            {selectedOptionNumber === index + 1 && (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultipleChoiceOptions;
