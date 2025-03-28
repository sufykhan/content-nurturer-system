
import { useState, useEffect } from 'react';

export const useOnboarding = () => {
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  useEffect(() => {
    // Check if the user has completed the onboarding
    const hasCompletedOnboarding = localStorage.getItem('onboardingComplete') === 'true';
    
    // If this is the first visit, show the onboarding
    if (!hasCompletedOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const startOnboarding = () => {
    setShowOnboarding(true);
  };

  const closeOnboarding = () => {
    setShowOnboarding(false);
  };

  return {
    showOnboarding,
    startOnboarding,
    closeOnboarding
  };
};
