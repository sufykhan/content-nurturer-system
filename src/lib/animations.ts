// Animation utilities for smooth micro-interactions

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4 }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.3 }
};

export const slideInFromLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.4 }
};

export const slideInFromRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.4 }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// CSS classes for animations (using Tailwind)
export const animationClasses = {
  fadeInUp: 'animate-in fade-in slide-in-from-bottom-4 duration-500',
  fadeIn: 'animate-in fade-in duration-400',
  scaleIn: 'animate-in zoom-in-95 duration-300',
  slideInFromLeft: 'animate-in slide-in-from-left-4 duration-400',
  slideInFromRight: 'animate-in slide-in-from-right-4 duration-400',
  bounceIn: 'animate-in zoom-in-50 duration-500',
  spinIn: 'animate-in spin-in-180 duration-600',
};

// Hover animation utilities
export const hoverScale = 'transition-transform hover:scale-105 duration-300';
export const hoverShadow = 'transition-shadow hover:shadow-lg duration-300';
export const hoverBrightness = 'transition-all hover:brightness-110 duration-300';
export const smoothTransition = 'transition-all duration-300 ease-in-out';
