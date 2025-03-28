
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

type Step = {
  target: string;
  title: string;
  content: string;
  placement?: 'top' | 'right' | 'bottom' | 'left';
};

const steps: Step[] = [
  {
    target: '[data-tour="sidebar"]',
    title: 'Course Navigation',
    content: 'Browse through modules and lessons using this sidebar. Click on any lesson to view its content.',
    placement: 'right'
  },
  {
    target: '[data-tour="content-viewer"]',
    title: 'Lesson Content',
    content: 'This area displays the selected lesson content with rich text, code examples, and more.',
    placement: 'left'
  },
  {
    target: '[data-tour="module-toggle"]',
    title: 'Expand/Collapse Modules',
    content: 'Click here to expand or collapse modules to better navigate through the course content.',
    placement: 'bottom'
  },
  {
    target: '[data-tour="enroll-button"]',
    title: 'Enroll in Course',
    content: 'Click here to enroll in the course and unlock all lessons and resources.',
    placement: 'top'
  }
];

type OnboardingTourProps = {
  isOpen: boolean;
  onClose: () => void;
};

const OnboardingTour = ({ isOpen, onClose }: OnboardingTourProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showWelcomeModal, setShowWelcomeModal] = useState(isOpen);
  const [activeTourStep, setActiveTourStep] = useState<Step | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!showWelcomeModal && isOpen && currentStep < steps.length) {
      const targetElement = document.querySelector(steps[currentStep].target);
      if (targetElement) {
        setActiveTourStep(steps[currentStep]);
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Add highlight effect to the target element
        targetElement.classList.add('ring-2', 'ring-primary', 'ring-offset-2');
        
        return () => {
          targetElement.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
        };
      }
    }
  }, [currentStep, showWelcomeModal, isOpen]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeTour();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeTour = () => {
    // Clear any highlights
    steps.forEach(step => {
      const el = document.querySelector(step.target);
      if (el) {
        el.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
      }
    });
    
    localStorage.setItem('onboardingComplete', 'true');
    toast({
      title: "Tour completed!",
      description: "You're now ready to explore the platform. Happy learning!",
    });
    onClose();
  };

  const skipTour = () => {
    // Clear any highlights
    steps.forEach(step => {
      const el = document.querySelector(step.target);
      if (el) {
        el.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
      }
    });
    
    localStorage.setItem('onboardingComplete', 'true');
    onClose();
  };

  // Calculate position for the tooltip
  const getTooltipPosition = () => {
    if (!activeTourStep) return {};
    
    const targetElement = document.querySelector(activeTourStep.target);
    if (!targetElement) return {};
    
    const rect = targetElement.getBoundingClientRect();
    const placement = activeTourStep.placement || 'bottom';
    
    switch (placement) {
      case 'top':
        return {
          top: `${rect.top - 130}px`,
          left: `${rect.left + rect.width / 2 - 150}px`,
        };
      case 'right':
        return {
          top: `${rect.top + rect.height / 2 - 65}px`,
          left: `${rect.right + 20}px`,
        };
      case 'bottom':
        return {
          top: `${rect.bottom + 20}px`,
          left: `${rect.left + rect.width / 2 - 150}px`,
        };
      case 'left':
        return {
          top: `${rect.top + rect.height / 2 - 65}px`,
          left: `${rect.left - 320}px`,
        };
      default:
        return {};
    }
  };

  return (
    <>
      {/* Welcome Modal */}
      <AlertDialog open={showWelcomeModal && isOpen} onOpenChange={setShowWelcomeModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Welcome to the Learning Platform!</AlertDialogTitle>
            <AlertDialogDescription>
              We've prepared a quick tour to help you understand how to navigate through courses and lessons.
              This will help you get the most out of your learning experience.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={skipTour}>Skip Tour</AlertDialogCancel>
            <AlertDialogAction onClick={() => setShowWelcomeModal(false)}>Start Tour</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Tour Tooltip */}
      {activeTourStep && !showWelcomeModal && isOpen && (
        <div 
          className="fixed z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 w-[300px]"
          style={{
            ...getTooltipPosition(),
            animation: 'fadeIn 0.3s ease-out',
          }}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-medium text-lg">{activeTourStep.title}</h3>
            <Button variant="ghost" size="sm" onClick={skipTour} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mb-4">{activeTourStep.content}</p>
          <div className="flex justify-between items-center">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
            <span className="text-xs text-muted-foreground">
              {currentStep + 1} of {steps.length}
            </span>
            <Button 
              variant="default" 
              size="sm" 
              onClick={handleNext}
              className="gap-1"
            >
              {currentStep < steps.length - 1 ? 'Next' : 'Finish'}
              {currentStep < steps.length - 1 && <ChevronRight className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default OnboardingTour;
