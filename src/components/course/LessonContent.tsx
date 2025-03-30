
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Edit } from 'lucide-react';
import { LessonViewerProps } from '@/types/course';
import { Card } from '@/components/ui/card';
import RichTextEditor from './RichTextEditor';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

const LessonContent: React.FC<LessonViewerProps> = ({
  content,
  isLocked,
  isAdmin,
  onEditContent,
  onSaveContent,
  isMarkdownContent
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentContent, setCurrentContent] = useState(content || '');
  const [displayContent, setDisplayContent] = useState('');

  // Configure marked to enable all required markdown features
  useEffect(() => {
    // Enable GFM (GitHub Flavored Markdown)
    marked.setOptions({
      gfm: true,
      breaks: true,
      headerIds: true,
      mangle: false
    });
  }, []);

  useEffect(() => {
    setCurrentContent(content || '');
    
    if (content) {
      // If it's markdown content, convert it to HTML for display
      if (isMarkdownContent) {
        const convertMarkdown = async () => {
          try {
            // Parse markdown to HTML then sanitize it
            const rawHtml = await marked.parse(content);
            const sanitizedHtml = DOMPurify.sanitize(rawHtml, {
              USE_PROFILES: { html: true },
              ALLOWED_TAGS: [
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'p', 'a', 'ul', 'ol',
                'nl', 'li', 'b', 'i', 'strong', 'em', 'strike', 'code', 'hr', 'br', 'div',
                'table', 'thead', 'caption', 'tbody', 'tr', 'th', 'td', 'pre', 'img', 'span'
              ],
              ALLOWED_ATTR: ['href', 'name', 'target', 'class', 'id', 'src', 'alt', 'title']
            });
            setDisplayContent(sanitizedHtml);
          } catch (error) {
            console.error('Error parsing markdown:', error);
            setDisplayContent(content); // Fallback to raw content on error
          }
        };
        
        convertMarkdown();
      } else {
        // For HTML content, just sanitize it
        setDisplayContent(DOMPurify.sanitize(content, {
          USE_PROFILES: { html: true }
        }));
      }
    } else {
      setDisplayContent('');
    }
    
    console.log("Content received in LessonContent:", content ? `${content.substring(0, 100)}...` : "No content");
    console.log("Is markdown content:", isMarkdownContent);
  }, [content, isMarkdownContent]);

  const handleEditToggle = () => {
    if (onEditContent) {
      onEditContent();
    }
    setIsEditing(true);
  };

  const handleSaveContent = async (newContent: string) => {
    setCurrentContent(newContent);
    
    // If it's markdown, convert to HTML for display
    if (isMarkdownContent) {
      try {
        const rawHtml = await marked.parse(newContent);
        const sanitizedHtml = DOMPurify.sanitize(rawHtml, {
          USE_PROFILES: { html: true }
        });
        setDisplayContent(sanitizedHtml);
      } catch (error) {
        console.error('Error parsing markdown:', error);
        setDisplayContent(newContent);
      }
    } else {
      setDisplayContent(DOMPurify.sanitize(newContent, {
        USE_PROFILES: { html: true }
      }));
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
      </div>
    );
  }

  if (isEditing) {
    return (
      <RichTextEditor 
        initialContent={currentContent} 
        onSave={handleSaveContent} 
        onCancel={handleCancelEdit}
        isMarkdownMode={isMarkdownContent}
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
    <div className="relative">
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
      <Card className={`overflow-hidden shadow-sm ${isMarkdownContent ? 'markdown-content' : ''}`}>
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
