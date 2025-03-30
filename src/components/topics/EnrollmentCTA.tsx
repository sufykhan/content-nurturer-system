
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import LazyAuth from "@/components/auth/LazyAuth";
import JuspayPayment from "@/components/payments/JuspayPayment";

interface EnrollmentCTAProps {
  onEnroll: () => void;
  courseFee?: number;
  courseId?: string;
}

const EnrollmentCTA: React.FC<EnrollmentCTAProps> = ({ 
  onEnroll, 
  courseFee = 499, 
  courseId = "default"
}) => {
  const { isAuthenticated } = useAuth();
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const handleEnrollClick = () => {
    if (!isAuthenticated) {
      return;
    }
    setShowPaymentOptions(true);
  };

  const handlePaymentComplete = () => {
    setShowPaymentOptions(false);
    onEnroll();
  };

  if (showPaymentOptions && isAuthenticated) {
    return (
      <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
        <div className="mb-4">
          <h3 className="text-xl font-bold">Complete Your Enrollment</h3>
          <p className="text-muted-foreground">Choose your preferred payment method</p>
        </div>
        
        <JuspayPayment 
          courseId={courseId} 
          amount={courseFee} 
          onPaymentComplete={handlePaymentComplete} 
        />
        
        <Button 
          variant="ghost" 
          onClick={() => setShowPaymentOptions(false)} 
          className="mt-4 w-full"
        >
          Cancel
        </Button>
      </Card>
    );
  }
  
  return (
    <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">Ready to start learning?</h3>
          <p className="text-muted-foreground">Enroll now for ₹{courseFee} to access all course materials.</p>
        </div>
        
        {isAuthenticated ? (
          <Button onClick={handleEnrollClick} size="lg">
            Enroll Now
          </Button>
        ) : (
          <LazyAuth redirectAfterLogin="/topics">
            {(showAuth) => (
              <Button 
                onClick={showAuth} 
                size="lg"
              >
                Sign In to Enroll
              </Button>
            )}
          </LazyAuth>
        )}
      </div>
    </Card>
  );
};

export default EnrollmentCTA;
