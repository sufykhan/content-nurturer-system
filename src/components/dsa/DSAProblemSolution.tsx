
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { findProblemById } from '@/data/dsaProblems';
import StepProgress from './StepProgress';
import StepContent from './StepContent';
import NavigationButtons from './NavigationButtons';
import { DSA_STEPS } from '@/constants/dsaSteps';
import { useDSASolution } from '@/hooks/useDSASolution';

interface DSAProblemSolutionProps {
  problemId: string;
  step: number;
}

const DSAProblemSolution: React.FC<DSAProblemSolutionProps> = ({ problemId, step }) => {
  const problem = findProblemById(problemId);
  
  const {
    selectedOptionNumber,
    stepCompleted,
    showHint,
    currentStepContent,
    handlePrevious,
    handleNext,
    handleSelectOption,
    toggleHint
  } = useDSASolution(problemId, step);
  
  if (!problem) {
    return <div>Problem not found</div>;
  }

  // Define the 4 steps with completion status
  const steps = DSA_STEPS.map(stepConfig => ({
    ...stepConfig,
    isCompleted: step > stepConfig.id
  }));
  
  return (
    <div className="max-w-6xl mx-auto">
      {/* Step Progress Bar */}
      <StepProgress steps={steps} currentStep={step} />
      
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle>
            {currentStepContent.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <StepContent
            title={currentStepContent.title}
            content={currentStepContent.content}
            options={currentStepContent.options}
            code={currentStepContent.code}
            explanation={currentStepContent.explanation}
            hint={currentStepContent.hint}
            selectedOptionNumber={selectedOptionNumber}
            onSelectOption={handleSelectOption}
            stepCompleted={stepCompleted}
            showHint={showHint}
            step={step}
            toggleHint={toggleHint}
          />
        </CardContent>
      </Card>
      
      <NavigationButtons
        step={step}
        isNextDisabled={(step === 1 || step === 2) && !stepCompleted}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
};

export default DSAProblemSolution;
