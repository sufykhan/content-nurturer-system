import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, userService } from '@/lib/api/services/userService';
import { toast } from '@/components/ui/use-toast';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  loginWithGoogle: (token: string) => Promise<boolean>;
  logout: () => void;
  hasRole: (role: User['role'] | User['role'][]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      // Check for existing token
      const token = localStorage.getItem('auth_token');
      const userJson = localStorage.getItem('user');
      
      if (userJson) {
        try {
          // Parse user from localStorage
          const localUser = JSON.parse(userJson);
          setUser(localUser);
          
          // If there's a token, verify it with backend
          if (token) {
            try {
              // Verify token validity with backend
              const response = await userService.getCurrentUser();
              if (response.data) {
                setUser(response.data);
                localStorage.setItem('user', JSON.stringify(response.data));
              }
            } catch (error) {
              console.error('Auth verification error:', error);
              // Keep using the localStorage user even if API call fails
            }
          }
        } catch (error) {
          console.error('Auth initialization error:', error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      
      setIsLoading(false);
    };

    initAuth();
    
    // Listen for storage changes
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'user' && event.newValue) {
        try {
          const updatedUser = JSON.parse(event.newValue);
          setUser(updatedUser);
        } catch (e) {
          console.error('Error parsing updated user data:', e);
        }
      } else if (event.key === 'user' && !event.newValue) {
        setUser(null);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const loginWithGoogle = async (token: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const response = await userService.loginWithGoogle(token);
      
      if (response.data?.user) {
        setUser(response.data.user);
        toast({
          title: "Login successful",
          description: `Welcome, ${response.data.user.firstName}!`
        });
        return true;
      }
      
      toast({
        title: "Login failed",
        description: response.error || "Failed to authenticate with Google",
        variant: "destructive"
      });
      return false;
    } catch (error) {
      console.error('Google login error:', error);
      toast({
        title: "Login error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    userService.logout();
    setUser(null);
    toast({
      title: "Logged out",
      description: "You have been successfully logged out."
    });
  };

  const hasRole = (role: User['role'] | User['role'][]) => {
    if (!user) {
      // Try to get role from localStorage as a fallback
      try {
        const userJson = localStorage.getItem('user');
        if (userJson) {
          const localUser = JSON.parse(userJson);
          if (Array.isArray(role)) {
            return role.includes(localUser.role);
          }
          return localUser.role === role;
        }
      } catch (e) {
        console.error('Error checking role from localStorage:', e);
      }
      return false;
    }
    
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    loginWithGoogle,
    logout,
    hasRole
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
