
import React from "react";
import { Link } from "react-router-dom";
import RegisterForm from "@/components/auth/RegisterForm";
import { Button } from "@/components/ui/button";

const RegisterPage = () => {
  return (
    <div className="container max-w-screen-xl mx-auto py-16 px-4 flex flex-col items-center">
      <Link to="/">
        <Button variant="ghost" size="sm">
          Back to Home
        </Button>
      </Link>
      <div className="w-full max-w-md mt-8">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
