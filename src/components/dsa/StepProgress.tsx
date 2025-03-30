
import React from 'react';
import { cn } from '@/lib/utils';

interface Step {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
}

const StepProgress: React.FC<StepProgressProps> = ({ steps, currentStep }) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        {steps.map((step) => (
          <div 
            key={step.id} 
            className={cn(
              "flex-1 text-center relative",
              step.id === currentStep ? "text-primary font-semibold" : "text-muted-foreground"
            )}
          >
            <div 
              className={cn(
                "h-2 absolute top-0 left-0 right-0",
                step.isCompleted || step.id === currentStep ? "bg-primary" : "bg-gray-200"
              )}
              style={{ width: "100%" }}
            ></div>
            <div className="mt-4">{`Step ${step.id}`}</div>
            <div className="text-xs mt-1 hidden sm:block">{step.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepProgress;
