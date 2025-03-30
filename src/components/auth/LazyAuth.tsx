
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Mail } from 'lucide-react';

interface LazyAuthProps {
  children: (showAuth: () => void) => React.ReactNode;
  redirectAfterLogin?: string;
  buttonText?: string;
}

const LazyAuth = ({ 
  children, 
  redirectAfterLogin, 
  buttonText = "Continue with Google" 
}: LazyAuthProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const showAuthDialog = () => {
    if (isAuthenticated) return true;
    setIsOpen(true);
    return false;
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const success = await loginWithGoogle("dummy-google-token");
      if (success) {
        setIsOpen(false);
        if (redirectAfterLogin) {
          navigate(redirectAfterLogin);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {children(showAuthDialog)}
      
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign in to continue</DialogTitle>
            <DialogDescription>
              Please sign in with your Google account to continue.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2 py-4">
            <Button 
              className="w-full" 
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <Mail className="mr-2 h-4 w-4" /> {buttonText}
            </Button>
          </div>
          <DialogFooter className="sm:justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LazyAuth;
