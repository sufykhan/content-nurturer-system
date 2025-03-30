
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { Mail } from "lucide-react";

const RegisterForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGoogleRegister = async () => {
    // In a real implementation, you would integrate with Google OAuth
    // For this example, we'll simulate a successful registration with a dummy token
    setIsSubmitting(true);
    try {
      const success = await loginWithGoogle("dummy-google-token");
      if (success) {
        navigate("/topics");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Create an account</CardTitle>
        <CardDescription className="text-center">Sign up with your Google account</CardDescription>
      </CardHeader>
      <CardContent>
        <Button 
          className="w-full" 
          onClick={handleGoogleRegister}
          disabled={isSubmitting}
        >
          <Mail className="mr-2 h-4 w-4" /> Sign up with Google
        </Button>
        
        <div className="text-center text-sm text-muted-foreground mt-4">
          By clicking continue, you agree to our Terms of Service and Privacy Policy.
        </div>
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-center text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default RegisterForm;
