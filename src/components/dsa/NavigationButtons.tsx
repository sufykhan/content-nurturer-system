
import React from 'react';
import { Button } from '@/components/ui/button';

interface NavigationButtonsProps {
  step: number;
  isNextDisabled: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  step,
  isNextDisabled,
  onPrevious,
  onNext
}) => {
  return (
    <div className="flex justify-between">
      <Button 
        variant="outline"
        onClick={onPrevious}
      >
        {step > 1 ? "Previous" : "Back to Problem"}
      </Button>
      <Button 
        onClick={onNext}
        disabled={isNextDisabled}
      >
        {step < 4 ? "Next" : "Finish"}
      </Button>
    </div>
  );
};

export default NavigationButtons;
