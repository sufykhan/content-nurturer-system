
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Mail, UserCog } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const LoginPage = () => {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);

  // Check if user is admin on component mount
  React.useEffect(() => {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const userData = JSON.parse(userJson);
      setIsAdmin(userData.role === 'admin');
    }
  }, []);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const success = await loginWithGoogle("dummy-google-token");
      if (success) {
        navigate("/topics");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAdminRole = () => {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const userData = JSON.parse(userJson);
      // Toggle between admin and student role
      const newRole = userData.role === 'admin' ? 'student' : 'admin';
      userData.role = newRole;
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Update state
      setIsAdmin(newRole === 'admin');
      
      toast({
        title: newRole === 'admin' ? "Admin access granted" : "Switched to student role",
        description: newRole === 'admin' ? "You are now an admin for testing purposes" : "You are now a regular student user",
      });
      
      // Reload page to update UI based on new role
      window.location.reload();
    } else {
      // Create a new user object if none exists
      const newUser = {
        id: 'test-user-id',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
        role: 'admin'
      };
      localStorage.setItem('user', JSON.stringify(newUser));
      setIsAdmin(true);
      
      toast({
        title: "Admin access granted",
        description: "You are now an admin for testing purposes",
      });
      
      // Reload page to update UI based on new role
      window.location.reload();
    }
  };

  return (
    <div className="container max-w-screen-xl mx-auto py-16 px-4 flex flex-col items-center">
      <Link to="/">
        <Button variant="ghost" size="sm">
          Back to Home
        </Button>
      </Link>
      <div className="w-full max-w-md mt-8">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Sign in</CardTitle>
            <CardDescription className="text-center">Continue with your Google account</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div id="google-signin-button" className="w-full flex justify-center">
              <Button 
                className="w-full" 
                onClick={handleGoogleLogin}
                disabled={isLoading}
              >
                <Mail className="mr-2 h-4 w-4" /> Continue with Google
              </Button>
            </div>
            <div className="w-full flex justify-center">
              <Button 
                variant={isAdmin ? "secondary" : "outline"}
                size="sm" 
                onClick={toggleAdminRole}
                className="flex items-center gap-2"
              >
                <UserCog className="h-4 w-4" />
                {isAdmin ? "Switch to Student" : "Switch to Admin"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
