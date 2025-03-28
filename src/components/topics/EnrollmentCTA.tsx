
import React from 'react';
import { Button } from '@/components/ui/button';

type EnrollmentCTAProps = {
  onEnroll: () => void;
};

const EnrollmentCTA = ({ onEnroll }: EnrollmentCTAProps) => {
  return (
    <div className="mt-8 p-6 border rounded-lg bg-muted/50">
      <h2 className="text-xl font-bold mb-4">Enroll in this Course</h2>
      <p className="text-muted-foreground mb-6">
        Gain access to all modules, lessons, and resources.
      </p>
      <Button size="lg" onClick={onEnroll}>
        Enroll Now (Free)
      </Button>
    </div>
  );
};

export default EnrollmentCTA;
