
import React, { useState } from 'react';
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
      // In a real implementation, this would connect to a payment gateway
      // For now, we'll simulate a successful payment after a delay
      console.log(`Processing UPI payment for course ${courseId} with amount ₹${amount} using UPI ID ${upiId}`);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Payment Successful",
        description: `You have successfully enrolled in this course using UPI ID ${upiId}`,
      });
      
      onPaymentComplete();
    } catch (error) {
      console.error("Payment failed:", error);
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handlePayment} className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-semibold">UPI Payment</h3>
        </div>
        
        <div className="space-y-2">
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

export default UPIPayment;
