
import React from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import LazyAuth from "@/components/auth/LazyAuth";

interface EnrollmentCTAProps {
  onEnroll: () => void;
}

const EnrollmentCTA: React.FC<EnrollmentCTAProps> = ({ onEnroll }) => {
  const { isAuthenticated } = useAuth();

  return (
    <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">Ready to start learning?</h3>
          <p className="text-muted-foreground">Enroll now to access all course materials.</p>
        </div>
        
        {isAuthenticated ? (
          <Button onClick={onEnroll} size="lg">
            Enroll Now
          </Button>
        ) : (
          <LazyAuth redirectAfterLogin="/topics">
            {(showAuth) => (
              <Button 
                onClick={() => {
                  showAuth();
                  // Only call onEnroll if already authenticated
                  if (isAuthenticated) {
                    onEnroll();
                  }
                }} 
                size="lg"
              >
                Enroll Now
              </Button>
            )}
          </LazyAuth>
        )}
      </div>
    </Card>
  );
};

export default EnrollmentCTA;
