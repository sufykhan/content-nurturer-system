
import React from 'react';
import { Lightbulb } from 'lucide-react';

interface HintBoxProps {
  hint: string;
}

const HintBox: React.FC<HintBoxProps> = ({ hint }) => {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-md p-4 mb-6 dark:bg-amber-900/20 dark:border-amber-800">
      <div className="flex items-start">
        <Lightbulb className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
        <div>
          <p className="font-medium text-amber-800 dark:text-amber-300">Hint</p>
          <p className="text-amber-700 dark:text-amber-400">{hint}</p>
        </div>
      </div>
    </div>
  );
};

export default HintBox;
