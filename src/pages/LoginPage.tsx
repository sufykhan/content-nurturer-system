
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

  const makeUserAdmin = () => {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const userData = JSON.parse(userJson);
      userData.role = 'admin';
      localStorage.setItem('user', JSON.stringify(userData));
      
      window.location.reload();
      
      toast({
        title: "Admin access granted",
        description: "You are now an admin for testing purposes",
      });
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
                variant="outline" 
                size="sm" 
                onClick={makeUserAdmin}
                className="flex items-center gap-2"
              >
                <UserCog className="h-4 w-4" />
                Make Admin (Testing)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;

