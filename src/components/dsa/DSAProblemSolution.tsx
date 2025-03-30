
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { findProblemById } from '@/data/dsaProblems';
import StepProgress from './StepProgress';
import StepContent from './StepContent';
import NavigationButtons from './NavigationButtons';
import { DSA_STEPS } from '@/constants/dsaSteps';
import { useDSASolution } from '@/hooks/useDSASolution';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
    selectedLanguage,
    currentStepContent,
    handlePrevious,
    handleNext,
    handleSelectOption,
    toggleHint,
    handleLanguageChange
  } = useDSASolution(problemId, step);
  
  if (!problem) {
    return <div>Problem not found</div>;
  }

  // Define the 4 steps with completion status
  const steps = DSA_STEPS.map(stepConfig => ({
    ...stepConfig,
    isCompleted: step > stepConfig.id
  }));

  const availableLanguages = ['javascript', 'python', 'java', 'cpp', 'c'];
  
  const languageDisplayNames: Record<string, string> = {
    javascript: 'JavaScript',
    python: 'Python',
    java: 'Java',
    cpp: 'C++',
    c: 'C',
    typescript: 'TypeScript'
  };
  
  return (
    <div className="max-w-6xl mx-auto">
      {/* Step Progress Bar */}
      <StepProgress steps={steps} currentStep={step} />
      
      <Card className="mb-6">
        <CardHeader className="pb-3 flex flex-row justify-between items-center">
          <CardTitle>
            {currentStepContent.title}
          </CardTitle>
          
          {step === 3 && currentStepContent.codeSamples && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Language:</span>
              <Select
                value={selectedLanguage}
                onValueChange={handleLanguageChange}
              >
                <SelectTrigger className="w-[120px] h-8">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {availableLanguages.map(lang => (
                    <SelectItem key={lang} value={lang}>
                      {languageDisplayNames[lang] || lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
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
