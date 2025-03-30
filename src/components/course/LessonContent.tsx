
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Edit } from 'lucide-react';
import { LessonViewerProps } from '@/types/course';
import { Card } from '@/components/ui/card';
import RichTextEditor from './RichTextEditor';
import { ContentServiceFactory } from '@/lib/content/contentDecorators';
import { useTheme } from '../theme/ThemeProvider';
import LazyAuth from '@/components/auth/LazyAuth';

const LessonContent: React.FC<LessonViewerProps> = ({
  content,
  isLocked,
  isAdmin,
  onEditContent,
  onSaveContent,
  isMarkdownContent = false
}) => {
  const { theme } = useTheme();
  const contentThemeClass = theme === 'dark' ? 'editor-dark' : 'editor-light';
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentContent, setCurrentContent] = useState(content || '');
  const [displayContent, setDisplayContent] = useState('');

  useEffect(() => {
    setCurrentContent(content || '');
    
    const contentService = ContentServiceFactory.createForContentType(!!isMarkdownContent);
    try {
      const rendered = contentService.render(content || '');
      setDisplayContent(rendered);
      console.log("Content rendered successfully:", rendered.substring(0, 50) + "...");
    } catch (error) {
      console.error("Error rendering content:", error);
      setDisplayContent(content || '');
    }
    
    console.log("Content type:", isMarkdownContent ? "Markdown" : "HTML");
  }, [content, isMarkdownContent, theme]);

  const handleEditToggle = () => {
    if (onEditContent) {
      onEditContent();
    }
    setIsEditing(true);
  };

  const handleSaveContent = async (newContent: string) => {
    setCurrentContent(newContent);
    
    const contentService = ContentServiceFactory.createForContentType(!!isMarkdownContent);
    try {
      const rendered = contentService.render(newContent);
      setDisplayContent(rendered);
    } catch (error) {
      console.error("Error rendering content after save:", error);
      setDisplayContent(newContent);
    }
    
    setIsEditing(false);
    
    if (onSaveContent) {
      onSaveContent(newContent);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  if (isLocked) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <Lock className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">Content Locked</h3>
        <p className="text-muted-foreground max-w-md mb-6">
          This content is locked. Please enroll in the course to access it.
        </p>
        <LazyAuth redirectAfterLogin="/topics">
          {(showAuth) => (
            <Button onClick={showAuth} className="mb-4">
              Sign In to Access
            </Button>
          )}
        </LazyAuth>
      </div>
    );
  }

  if (isEditing) {
    return (
      <RichTextEditor 
        initialContent={currentContent} 
        onSave={handleSaveContent} 
        onCancel={handleCancelEdit}
        isMarkdownMode={!!isMarkdownContent}
      />
    );
  }

  if (!currentContent || currentContent.trim() === '') {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <h3 className="text-xl font-semibold mb-2">No Content Available</h3>
        <p className="text-muted-foreground max-w-md mb-6">
          This lesson doesn't have any content yet.
          {isAdmin && (
            <Button 
              variant="link" 
              onClick={handleEditToggle}
              className="ml-2"
            >
              Add Content
            </Button>
          )}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative ${contentThemeClass}`}>
      {isAdmin && (
        <div className="absolute top-2 right-2 z-10">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleEditToggle}
            className="flex items-center gap-2"
          >
            <Edit className="h-4 w-4" />
            Edit Content
          </Button>
        </div>
      )}
      <Card className="overflow-hidden shadow-sm">
        <div 
          className="prose prose-sm sm:prose lg:prose-lg max-w-none p-6 prose-headings:font-semibold prose-headings:text-primary
                    prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-md prose-img:shadow-md
                    prose-pre:bg-slate-100 dark:prose-pre:bg-slate-800 prose-pre:p-4 prose-pre:rounded-lg
                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
                    prose-strong:font-bold prose-strong:text-primary-800 prose-code:text-rose-500 dark:prose-code:text-rose-400
                    prose-table:border-collapse prose-td:border prose-td:border-slate-300 prose-td:p-2
                    prose-th:bg-slate-100 dark:prose-th:bg-slate-700 prose-th:border prose-th:border-slate-300 prose-th:p-2
                    dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: displayContent }}
        />
      </Card>
    </div>
  );
};

export default LessonContent;
