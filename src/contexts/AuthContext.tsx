
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, userService } from '@/lib/api/services/userService';
import { toast } from '@/components/ui/use-toast';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: (token: string) => Promise<boolean>;
  register: (userData: { email: string; password: string; firstName: string; lastName: string }) => Promise<boolean>;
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
      
      if (token && userJson) {
        try {
          // Set token in API config
          setUser(JSON.parse(userJson));
          
          // Verify token validity with backend
          const response = await userService.getCurrentUser();
          if (response.data) {
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
          } else {
            // Token invalid, clear session
            userService.logout();
            setUser(null);
          }
        } catch (error) {
          console.error('Auth initialization error:', error);
          userService.logout();
          setUser(null);
        }
      }
      
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const response = await userService.login(email, password);
      
      if (response.data?.user) {
        setUser(response.data.user);
        toast({
          title: "Login successful",
          description: `Welcome back, ${response.data.user.firstName}!`
        });
        return true;
      }
      
      toast({
        title: "Login failed",
        description: response.error || "Invalid email or password",
        variant: "destructive"
      });
      return false;
    } catch (error) {
      console.error('Login error:', error);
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

  const register = async (userData: { email: string; password: string; firstName: string; lastName: string }): Promise<boolean> => {
    try {
      setIsLoading(true);
      const response = await userService.register(userData);
      
      if (response.data?.user) {
        setUser(response.data.user);
        toast({
          title: "Registration successful",
          description: `Welcome, ${response.data.user.firstName}!`
        });
        return true;
      }
      
      toast({
        title: "Registration failed",
        description: response.error || "Failed to create account",
        variant: "destructive"
      });
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      toast({
        title: "Registration error",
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
    if (!user) return false;
    
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    loginWithGoogle,
    register,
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
