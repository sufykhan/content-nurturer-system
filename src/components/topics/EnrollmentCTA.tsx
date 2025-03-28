
import React from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

type EnrollmentCTAProps = {
  onEnroll: () => void;
};

const EnrollmentCTA = ({ onEnroll }: EnrollmentCTAProps) => {
  return (
    <div className="mt-8 p-6 border rounded-lg bg-muted/50 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="rounded-full p-3 bg-primary/10 text-primary">
          <BookOpen className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold mb-2">Unlock Full Course Access</h2>
          <p className="text-muted-foreground mb-4">
            Gain immediate access to all modules, lessons, and resources in this course.
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">Complete curriculum with hands-on exercises</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">Downloadable resources and code examples</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">Self-paced learning with lifetime access</span>
            </li>
          </ul>
          <Button size="lg" onClick={onEnroll} className="gap-2 w-full sm:w-auto">
            Enroll Now (Free)
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentCTA;
