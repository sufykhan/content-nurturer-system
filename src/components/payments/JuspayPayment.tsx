
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Card } from "@/components/ui/card";
import { CreditCard } from "lucide-react";

interface JuspayPaymentProps {
  courseId: string;
  amount: number;
  onPaymentComplete: () => void;
}

const JuspayPayment: React.FC<JuspayPaymentProps> = ({ courseId, amount, onPaymentComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [juspayLoaded, setJuspayLoaded] = useState(false);

  // Load Juspay SDK
  useEffect(() => {
    // Only load the script once
    if (!document.getElementById('juspay-sdk')) {
      const script = document.createElement('script');
      script.id = 'juspay-sdk';
      script.src = 'https://sandbox.juspay.in/hyper-sdk-web.js';
      script.async = true;
      script.onload = () => {
        console.log('Juspay SDK loaded');
        setJuspayLoaded(true);
      };
      document.body.appendChild(script);
    } else if (window.Juspay) {
      setJuspayLoaded(true);
    }

    return () => {
      // Cleanup function if needed
    };
  }, []);

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      if (!window.Juspay || !juspayLoaded) {
        throw new Error("Juspay SDK not loaded");
      }
      
      // In a real implementation, this would make an API call to your backend to create an order
      // and get the required parameters from Juspay
      console.log(`Creating order for course ${courseId} with amount ₹${amount}`);
      
      // Simulate backend API call to get order details
      const orderDetails = await simulateCreateOrder(courseId, amount);
      
      // Initialize Juspay
      const juspay = window.Juspay;
      juspay.Setup({
        payment_form: "#payment_form",
        client_id: "your_client_id", // Replace with actual client ID in production
        environment: "sandbox"
      });

      // Setup payment handler
      juspay.Process({
        order_id: orderDetails.order_id,
        merchant_id: orderDetails.merchant_id,
        payment_method_type: "all", // Show all payment methods
        callback_url: window.location.href
      }, {
        success(response: any) {
          console.log("Payment successful", response);
          toast({
            title: "Payment Successful",
            description: "You have successfully enrolled in this course.",
          });
          onPaymentComplete();
        },
        error(error: any) {
          console.error("Payment failed", error);
          toast({
            title: "Payment Failed",
            description: "There was an error processing your payment. Please try again.",
            variant: "destructive",
          });
        }
      });
    } catch (error) {
      console.error("Payment initialization failed:", error);
      toast({
        title: "Payment Setup Failed",
        description: "There was an error setting up the payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Simulate backend API call
  const simulateCreateOrder = async (courseId: string, amount: number) => {
    // In a real implementation, this would be an actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      order_id: `order_${Date.now()}`,
      merchant_id: "test_merchant",
      amount: amount,
      currency: "INR"
    };
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <CreditCard className="h-6 w-6 text-primary" />
        <h3 className="text-lg font-semibold">Secure Payment</h3>
      </div>
      
      <div id="payment_form" className="mb-4">
        {/* Juspay will inject payment form here */}
        {!juspayLoaded && <p className="text-sm text-muted-foreground">Loading payment options...</p>}
      </div>
      
      <div className="bg-muted p-3 rounded-md flex items-center gap-2 mb-4">
        <CreditCard className="h-5 w-5 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          Amount: <strong>₹{amount}</strong>
        </span>
      </div>
      
      <Button 
        onClick={handlePayment} 
        disabled={isProcessing || !juspayLoaded} 
        className="w-full"
      >
        {isProcessing ? "Processing..." : `Pay ₹${amount}`}
      </Button>
    </Card>
  );
};

// Add TypeScript declaration for the Juspay SDK
declare global {
  interface Window {
    Juspay?: {
      Setup: (config: any) => void;
      Process: (orderData: any, callbacks: any) => void;
    };
  }
}

export default JuspayPayment;
