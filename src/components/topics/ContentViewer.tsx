
import React from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Pencil } from 'lucide-react';

type ContentViewerProps = {
  content: string;
  isLocked?: boolean;
  isAdmin?: boolean;
  onEditContent?: () => void;
};

const ContentViewer = ({ content, isLocked, isAdmin, onEditContent }: ContentViewerProps) => {
  if (isLocked && !isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <div className="rounded-full bg-muted p-3 mb-4">
          <Lock className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-medium mb-2">Premium Content</h3>
        <p className="text-muted-foreground mb-4">
          This lesson is only available for enrolled students.
        </p>
        <Button>Enroll Now to Unlock</Button>
      </div>
    );
  }

  return (
    <div className="relative p-6">
      {isAdmin && onEditContent && (
        <Button 
          variant="outline" 
          size="sm" 
          className="absolute top-2 right-2 gap-1"
          onClick={onEditContent}
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>Edit Content</span>
        </Button>
      )}
      <div 
        className="prose prose-slate max-w-none dark:prose-invert prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-pre:bg-slate-800 prose-pre:p-4 prose-pre:rounded-md prose-code:text-blue-600 dark:prose-code:text-blue-400 prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-md prose-img:shadow-md"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default ContentViewer;
