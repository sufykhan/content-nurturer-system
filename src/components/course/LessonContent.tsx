
import React from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Edit } from 'lucide-react';
import { LessonViewerProps } from '@/types/course';

const LessonContent: React.FC<LessonViewerProps> = ({
  content,
  isLocked,
  isAdmin,
  onEditContent
}) => {
  if (isLocked) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <Lock className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">Content Locked</h3>
        <p className="text-muted-foreground max-w-md mb-6">
          This content is locked. Please enroll in the course to access it.
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {isAdmin && onEditContent && (
        <div className="absolute top-2 right-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onEditContent}
            className="flex items-center gap-2"
          >
            <Edit className="h-4 w-4" />
            Edit Content
          </Button>
        </div>
      )}
      <div 
        className="prose prose-sm sm:prose lg:prose-lg max-w-none p-6"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default LessonContent;
