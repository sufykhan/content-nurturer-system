
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { CreditCard, IndianRupee } from "lucide-react";
import { Card } from "@/components/ui/card";

interface UPIPaymentProps {
  courseId: string;
  amount: number;
  onPaymentComplete: () => void;
}

const UPIPayment: React.FC<UPIPaymentProps> = ({ courseId, amount, onPaymentComplete }) => {
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [juspayLoaded, setJuspayLoaded] = useState(false);

  // Load Juspay SDK specifically for UPI
  useEffect(() => {
    if (!document.getElementById('juspay-sdk')) {
      const script = document.createElement('script');
      script.id = 'juspay-sdk';
      script.src = 'https://sandbox.juspay.in/hyper-sdk-web.js';
      script.async = true;
      script.onload = () => {
        console.log('Juspay SDK loaded for UPI');
        setJuspayLoaded(true);
      };
      document.body.appendChild(script);
    } else if (window.Juspay) {
      setJuspayLoaded(true);
    }
  }, []);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!upiId || !upiId.includes('@')) {
      toast({
        title: "Invalid UPI ID",
        description: "Please enter a valid UPI ID (e.g., username@upi)",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // For backwards compatibility or if Juspay isn't loaded, use the old flow
      if (!window.Juspay || !juspayLoaded) {
        console.log(`Processing UPI payment for course ${courseId} with amount ₹${amount} using UPI ID ${upiId}`);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        toast({
          title: "Payment Successful",
          description: `You have successfully enrolled in this course using UPI ID ${upiId}`,
        });
        
        onPaymentComplete();
        return;
      }
      
      // Create a simulated order for Juspay UPI payment
      const orderDetails = await simulateCreateOrder(courseId, amount);
      
      // Initialize Juspay with UPI specific options
      const juspay = window.Juspay;
      juspay.Setup({
        payment_form: "#upi_payment_form",
        client_id: "your_client_id", // Replace with actual client ID in production
        environment: "sandbox"
      });

      // Process the payment with UPI-specific options
      juspay.Process({
        order_id: orderDetails.order_id,
        merchant_id: orderDetails.merchant_id,
        payment_method_type: "upi",
        vpa: upiId, // Use the UPI ID entered by the user
        callback_url: window.location.href
      }, {
        success(response: any) {
          console.log("UPI Payment successful", response);
          toast({
            title: "Payment Successful",
            description: `You have successfully enrolled in this course using UPI ID ${upiId}`,
          });
          onPaymentComplete();
        },
        error(error: any) {
          console.error("UPI Payment failed", error);
          toast({
            title: "Payment Failed",
            description: "There was an error processing your UPI payment. Please try again.",
            variant: "destructive",
          });
        }
      });
    } catch (error) {
      console.error("UPI Payment failed:", error);
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Simulate backend API call to create an order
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
      <form onSubmit={handlePayment} className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-semibold">UPI Payment</h3>
        </div>
        
        <div id="upi_payment_form" className="space-y-2">
          <Label htmlFor="upi-id">Enter your UPI ID</Label>
          <Input
            id="upi-id"
            placeholder="yourname@upi"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            disabled={isProcessing}
            required
          />
        </div>
        
        <div className="bg-muted p-3 rounded-md flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Amount: <strong>₹{amount}</strong>
          </span>
        </div>
        
        <Button 
          type="submit" 
          disabled={isProcessing} 
          className="w-full"
        >
          {isProcessing ? "Processing..." : `Pay ₹${amount}`}
        </Button>
      </form>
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

export default UPIPayment;
