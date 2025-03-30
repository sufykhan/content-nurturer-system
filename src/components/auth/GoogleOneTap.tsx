
import React, { useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          renderButton: (element: HTMLElement, options: any) => void;
          prompt: (callback?: (notification: any) => void) => void;
        };
      };
    };
  }
}

interface GoogleOneTapProps {
  promptOnLoad?: boolean;
  redirectPath?: string;
}

const GoogleOneTap: React.FC<GoogleOneTapProps> = ({ 
  promptOnLoad = true,
  redirectPath = '/topics'
}) => {
  const { loginWithGoogle, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const googleScriptLoaded = useRef(false);

  useEffect(() => {
    if (isAuthenticated || document.querySelector('script[src*="accounts.google.com/gsi/client"]')) {
      return; // Already authenticated or Google script already loaded
    }

    // Load Google Identity Services script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initializeGoogleOneTap;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [isAuthenticated]);

  const initializeGoogleOneTap = () => {
    if (!window.google || googleScriptLoaded.current || isAuthenticated) return;
    
    googleScriptLoaded.current = true;
    
    window.google.accounts.id.initialize({
      client_id: '1020997131413-6ar6rrvj4j4hhm55tt494j7fpb7rrs0n.apps.googleusercontent.com', // Replace with your Google Client ID
      callback: handleCredentialResponse,
      auto_select: true,
      cancel_on_tap_outside: false,
    });

    if (promptOnLoad) {
      window.google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log('One-tap was not displayed or was skipped');
        }
      });
    }
  };

  const handleCredentialResponse = async (response: any) => {
    try {
      const success = await loginWithGoogle(response.credential);
      if (success) {
        navigate(redirectPath);
      }
    } catch (error) {
      console.error('Google One-Tap sign-in error:', error);
    }
  };

  // No visible UI is rendered
  return null;
};

export default GoogleOneTap;
