
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";

const RegisterPage = () => {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleGoogleSignup = async () => {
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
            <CardTitle className="text-2xl font-bold text-center">Create an account</CardTitle>
            <CardDescription className="text-center">Sign up with your Google account</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div id="google-signup-button" className="w-full flex justify-center">
              <Button 
                className="w-full" 
                onClick={handleGoogleSignup}
                disabled={isLoading}
              >
                <Mail className="mr-2 h-4 w-4" /> Sign up with Google
              </Button>
            </div>
            <div className="text-center text-sm text-muted-foreground">
              By clicking continue, you agree to our Terms of Service and Privacy Policy.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
