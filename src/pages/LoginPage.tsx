
import React from "react";
import { Link } from "react-router-dom";
import LoginForm from "@/components/auth/LoginForm";
import { Button } from "@/components/ui/button";

const LoginPage = () => {
  return (
    <div className="container max-w-screen-xl mx-auto py-16 px-4 flex flex-col items-center">
      <Link to="/">
        <Button variant="ghost" size="sm">
          Back to Home
        </Button>
      </Link>
      <div className="w-full max-w-md mt-8">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
