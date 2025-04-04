
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { getStepContent } from '@/utils/dsaStepContentUtils';

export function useDSASolution(problemId: string, step: number) {
  const navigate = useNavigate();
  const [selectedOptionNumber, setSelectedOptionNumber] = useState<number | null>(null);
  const [stepCompleted, setStepCompleted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  
  const handlePrevious = () => {
    if (step > 1) {
      navigate(`/problems/${problemId}/solution/${step - 1}`);
      setSelectedOptionNumber(null);
      setStepCompleted(false);
      setShowHint(false);
    } else {
      navigate(`/problems/${problemId}`);
    }
  };
  
  const handleNext = () => {
    if (step < 4) {
      navigate(`/problems/${problemId}/solution/${step + 1}`);
      setSelectedOptionNumber(null);
      setStepCompleted(false);
      setShowHint(false);
    } else {
      navigate(`/problems`);
    }
  };
  
  const handleSelectOption = (optionNumber: number) => {
    setSelectedOptionNumber(optionNumber);
    // If this is step 1 or 2 and the first option is selected (which is correct in our example)
    if ((step === 1 || step === 2) && optionNumber === 1) {
      setStepCompleted(true);
    } else if (step === 1 || step === 2) {
      setStepCompleted(false);
    } else {
      // For step 3 and 4, just view the solution
      setStepCompleted(true);
    }
  };

  const toggleHint = () => {
    if (!showHint) {
      toast({
        title: "Hint revealed",
        description: "Try to solve the problem on your own before using more hints.",
      });
    }
    setShowHint(!showHint);
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
  };

  // Get the current step content
  const currentStepContent = getStepContent(problemId, step, selectedOptionNumber, selectedLanguage);

  return {
    selectedOptionNumber,
    stepCompleted,
    showHint,
    selectedLanguage,
    currentStepContent,
    handlePrevious,
    handleNext,
    handleSelectOption,
    toggleHint,
    handleLanguageChange,
  };
}
