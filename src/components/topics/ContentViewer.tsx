
import React from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Pencil } from 'lucide-react';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css'; // You can choose different styles
import { useTheme } from '../theme/ThemeProvider';
import LazyAuth from '@/components/auth/LazyAuth';

type ContentViewerProps = {
  content: string;
  isLocked?: boolean;
  isAdmin?: boolean;
  onEditContent?: () => void;
  isMarkdownContent?: boolean;
};

const ContentViewer = ({ 
  content, 
  isLocked, 
  isAdmin, 
  onEditContent,
  isMarkdownContent = false
}: ContentViewerProps) => {
  const { theme } = useTheme();
  const viewerThemeClass = theme === 'dark' ? 'editor-dark' : 'editor-light';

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
        <LazyAuth redirectAfterLogin="/topics">
          {(showAuth) => (
            <Button onClick={showAuth}>Enroll Now to Unlock</Button>
          )}
        </LazyAuth>
      </div>
    );
  }

  const renderContent = () => {
    if (!content || content.trim() === '') {
      return '';
    }
    
    if (isMarkdownContent) {
      try {
        // Configure markdown-it
        const md = new MarkdownIt({
          html: true,
          breaks: true,
          linkify: true,
          typographer: true,
          highlight: function(code, lang) {
            if (lang && hljs.getLanguage(lang)) {
              try {
                return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value;
              } catch (error) {
                console.error('Error highlighting code:', error);
              }
            }
            return hljs.highlightAuto(code).value;
          }
        });
        
        return md.render(content);
      } catch (error) {
        console.error('Error parsing markdown:', error);
        return content;
      }
    }
    
    return content; // Return HTML content as-is
  };

  return (
    <div className={`relative p-6 ${viewerThemeClass}`}>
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
        className="prose prose-slate max-w-none dark:prose-invert prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg 
                   prose-pre:bg-slate-800 dark:prose-pre:bg-slate-900 prose-pre:text-white dark:prose-pre:text-slate-100 prose-pre:p-4 prose-pre:rounded-md 
                   prose-code:text-blue-600 dark:prose-code:text-blue-400 prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:p-0.5 prose-code:rounded
                   prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-md prose-img:shadow-md"
        dangerouslySetInnerHTML={{ __html: renderContent() }}
      />
    </div>
  );
};

export default ContentViewer;
