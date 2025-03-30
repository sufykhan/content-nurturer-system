
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit, Eye, Save, X, Code } from 'lucide-react';
import { RichTextEditorProps } from '@/types/course';
import { toast } from "@/components/ui/use-toast";
import MarkdownIt from 'markdown-it';
import ContentFormatMenu from './ContentFormatMenu';

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent,
  onSave,
  onCancel,
  isMarkdownMode = false
}) => {
  const [content, setContent] = useState(initialContent || '');
  const [activeTab, setActiveTab] = useState<string>('edit');
  const [editorMode, setEditorMode] = useState<'html' | 'markdown'>(isMarkdownMode ? 'markdown' : 'html');
  const [selectionStart, setSelectionStart] = useState<number>(0);
  const [selectionEnd, setSelectionEnd] = useState<number>(0);
  const [showFormatMenu, setShowFormatMenu] = useState(false);
  const [selectionCoords, setSelectionCoords] = useState<{ x: number; y: number } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  
  // Initialize markdown-it
  const md = React.useMemo(() => {
    return new MarkdownIt({
      html: true,
      breaks: true,
      linkify: true,
      typographer: true,
      highlight: function(str, lang) {
        // This is where you could add syntax highlighting
        return str;
      }
    });
  }, []);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleSave = () => {
    let finalContent = content;
    
    // If in markdown mode, convert markdown to HTML before saving
    if (editorMode === 'markdown') {
      try {
        finalContent = md.render(content);
        console.log("Converted markdown to HTML:", finalContent.substring(0, 100) + "...");
      } catch (error) {
        console.error("Error converting markdown to HTML:", error);
        toast({
          title: "Markdown Error",
          description: "There was an error converting your markdown to HTML.",
          variant: "destructive"
        });
        return;
      }
    }
    
    onSave(finalContent);
    toast({
      title: "Content Saved",
      description: "The lesson content has been saved successfully.",
    });
  };

  const toggleEditorMode = () => {
    setEditorMode(editorMode === 'html' ? 'markdown' : 'html');
    toast({
      title: `Switched to ${editorMode === 'html' ? 'Markdown' : 'HTML'} Mode`,
      description: `You are now editing in ${editorMode === 'html' ? 'Markdown' : 'HTML'} format.`,
    });
  };

  // For preview, render HTML directly if in HTML mode, or convert markdown to HTML if in markdown mode
  const getPreviewContent = () => {
    if (editorMode === 'html') {
      return content;
    } else {
      try {
        return md.render(content);
      } catch (error) {
        return `<p class="text-red-500">Error rendering markdown: ${error instanceof Error ? error.message : 'Unknown error'}</p>`;
      }
    }
  };

  // Format selection helper functions
  const insertAtCursor = (before: string, after: string = '') => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const currentContent = content;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = currentContent.substring(start, end);
    
    const newContent = 
      currentContent.substring(0, start) + 
      before + selectedText + after + 
      currentContent.substring(end);
    
    setContent(newContent);
    
    // Set focus back to textarea and restore selection + new formatting length
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + selectedText.length + after.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
    
    // Hide the format menu after applying formatting
    setShowFormatMenu(false);
  };

  const handleFormatClick = (format: string, before: string, after: string = '') => {
    insertAtCursor(before, after);
  };

  const insertCodeBlock = () => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const currentContent = content;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = currentContent.substring(start, end);
    
    // Create the code block with triple backticks
    let codeBlock;
    if (editorMode === 'markdown') {
      codeBlock = '\n```\n' + (selectedText || 'Your code here') + '\n```\n';
    } else {
      codeBlock = '\n<pre><code>' + (selectedText || 'Your code here') + '</code></pre>\n';
    }
    
    const newContent = 
      currentContent.substring(0, start) + 
      codeBlock + 
      currentContent.substring(end);
    
    setContent(newContent);
    
    // Set focus back to textarea and place cursor inside the code block
    setTimeout(() => {
      textarea.focus();
      const cursorPos = start + (editorMode === 'markdown' ? 5 : 11) + (selectedText ? 0 : 'Your code here'.length);
      textarea.setSelectionRange(cursorPos, cursorPos + (selectedText ? selectedText.length : 0));
    }, 0);
    
    // Hide the format menu
    setShowFormatMenu(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Support keyboard shortcuts for common formatting
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          if (editorMode === 'markdown') {
            insertAtCursor('**', '**');
          } else {
            insertAtCursor('<strong>', '</strong>');
          }
          break;
        case 'i':
          e.preventDefault();
          if (editorMode === 'markdown') {
            insertAtCursor('*', '*');
          } else {
            insertAtCursor('<em>', '</em>');
          }
          break;
        case 'k':
          e.preventDefault();
          if (editorMode === 'markdown') {
            insertAtCursor('[', '](url)');
          } else {
            insertAtCursor('<a href="url">', '</a>');
          }
          break;
        case '`':
          e.preventDefault();
          insertCodeBlock();
          break;
        // Add more shortcuts as needed
      }
    } else if (e.key === 'Escape') {
      // Hide the format menu when Escape is pressed
      setShowFormatMenu(false);
    }
  };

  // Get selection coordinates to position the format menu
  const getSelectionCoordinates = () => {
    const selection = window.getSelection();
    
    if (!selection || selection.rangeCount === 0) {
      return null;
    }
    
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    // Make sure there is an actual selection with width/height
    if (rect.width === 0 && rect.height === 0) {
      return null;
    }
    
    return {
      x: rect.left + (rect.width / 2),
      y: rect.top
    };
  };

  // Handle text selection
  const handleSelectionChange = () => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    
    setSelectionStart(start);
    setSelectionEnd(end);
    
    // Only show format menu if text is actually selected
    if (start !== end) {
      // Get text coordinates using the selection API
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        
        if (rect.width > 0 || rect.height > 0) {
          setSelectionCoords({
            x: rect.left + (rect.width / 2),
            y: rect.top
          });
          setShowFormatMenu(true);
        }
      }
    } else {
      // No text selected, hide the menu
      setShowFormatMenu(false);
    }
  };

  // Handle mouseup to detect selections
  const handleMouseUp = () => {
    setTimeout(handleSelectionChange, 0);
  };
  
  // Handle mousedown to capture potential start of new selection
  const handleMouseDown = () => {
    // If we're clicking elsewhere, hide the menu
    setShowFormatMenu(false);
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Add mouseup event listener to detect selection changes
      textarea.addEventListener('mouseup', handleMouseUp);
      textarea.addEventListener('keyup', handleSelectionChange);
      
      // Listen for selectstart event
      document.addEventListener('selectstart', () => {
        // This will be fired when a selection begins
        setShowFormatMenu(false);
      });
      
      return () => {
        textarea.removeEventListener('mouseup', handleMouseUp);
        textarea.removeEventListener('keyup', handleSelectionChange);
        document.removeEventListener('selectstart', () => {});
      };
    }
  }, []);

  // Use useEffect to add document click handler to hide menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showFormatMenu && 
          textareaRef.current && 
          !textareaRef.current.contains(e.target as Node) &&
          e.target instanceof Node &&
          document.querySelector('.format-menu') && 
          !document.querySelector('.format-menu')!.contains(e.target)) {
        setShowFormatMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showFormatMenu]);

  return (
    <Card className="border shadow-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="text-lg font-medium">Lesson Content Editor</h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleEditorMode}
            className="flex items-center gap-2"
          >
            {editorMode === 'html' ? 'Switch to Markdown' : 'Switch to HTML'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="flex items-center gap-2"
          >
            <X className="h-4 w-4" />
            Cancel
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleSave}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="edit" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="px-4 pt-2 border-b">
          <TabsList className="grid w-60 grid-cols-2">
            <TabsTrigger value="edit" className="flex items-center gap-2">
              <Edit className="h-4 w-4" />
              Edit {editorMode === 'markdown' ? 'Markdown' : 'HTML'}
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="edit" className="p-4 relative">
          <div className="text-sm text-muted-foreground mb-2 flex justify-between items-center">
            <span>
              {editorMode === 'markdown' 
                ? 'Select text to see formatting options. Basic Markdown is supported.'
                : 'Select text to see formatting options. HTML tags are supported.'}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={insertCodeBlock}
              className="flex items-center gap-2"
            >
              <Code className="h-4 w-4" />
              Insert Code Block
            </Button>
          </div>
          
          <div className="relative" ref={editorRef}>
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={handleContentChange}
              onKeyDown={handleKeyDown}
              onSelect={handleSelectionChange}
              onMouseUp={handleMouseUp}
              onMouseDown={handleMouseDown}
              className="min-h-[400px] font-mono text-sm"
              placeholder={editorMode === 'markdown' 
                ? '# Lesson Title\n\nYour **markdown** content here...\n\n```\nCode blocks are supported with triple backticks\n```'
                : '<h1>Lesson Title</h1>\n<p>Your content here...</p>\n<pre><code>Code blocks are supported</code></pre>'}
            />
          </div>
          
          <ContentFormatMenu 
            isMarkdownMode={editorMode === 'markdown'}
            onFormatClick={handleFormatClick}
            selectionCoords={selectionCoords}
            isVisible={showFormatMenu}
          />
        </TabsContent>

        <TabsContent value="preview" className="border-0 p-0">
          <div className="p-4 border-b bg-muted/50 text-sm text-muted-foreground">
            Preview of how the content will appear to students
          </div>
          <div 
            className="prose prose-sm sm:prose lg:prose-lg max-w-none p-6 prose-headings:font-semibold prose-headings:text-primary
                      prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-md prose-img:shadow-md
                      prose-pre:bg-slate-800 dark:prose-pre:bg-slate-900 prose-pre:text-white dark:prose-pre:text-slate-100 prose-pre:p-4 prose-pre:rounded-lg
                      prose-code:text-rose-500 dark:prose-code:text-rose-400 prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:p-0.5 prose-code:rounded
                      prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
                      prose-strong:font-bold prose-strong:text-primary-800
                      prose-table:border-collapse prose-td:border prose-td:border-slate-300 prose-td:p-2
                      prose-th:bg-slate-100 dark:prose-th:bg-slate-700 prose-th:border prose-th:border-slate-300 prose-th:p-2
                      dark:prose-invert min-h-[400px]"
            dangerouslySetInnerHTML={{ __html: getPreviewContent() }}
          />
        </TabsContent>
      </Tabs>

      <div className="p-4 bg-muted/20 border-t">
        <p className="text-sm text-muted-foreground">
          {editorMode === 'markdown'
            ? 'Pro tip: Ctrl+` to insert a code block, or use triple backticks (```) for multi-line code. Use Ctrl+B for bold and Ctrl+I for italic.'
            : 'Pro tip: Ctrl+` to insert a code block, or use <pre><code> tags for multi-line code. Use Ctrl+B for bold and Ctrl+I for italic.'}
        </p>
      </div>
    </Card>
  );
};

const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
  // Support keyboard shortcuts for common formatting
  if (e.ctrlKey || e.metaKey) {
    switch (e.key) {
      case 'b':
        e.preventDefault();
        if (editorMode === 'markdown') {
          insertAtCursor('**', '**');
        } else {
          insertAtCursor('<strong>', '</strong>');
        }
        break;
      case 'i':
        e.preventDefault();
        if (editorMode === 'markdown') {
          insertAtCursor('*', '*');
        } else {
          insertAtCursor('<em>', '</em>');
        }
        break;
      case 'k':
        e.preventDefault();
        if (editorMode === 'markdown') {
          insertAtCursor('[', '](url)');
        } else {
          insertAtCursor('<a href="url">', '</a>');
        }
        break;
      case '`':
        e.preventDefault();
        insertCodeBlock();
        break;
      // Add more shortcuts as needed
    }
  } else if (e.key === 'Escape') {
    // Hide the format menu when Escape is pressed
    setShowFormatMenu(false);
  }
};

// Get selection coordinates to position the format menu
const getSelectionCoordinates = () => {
  const selection = window.getSelection();
  
  if (!selection || selection.rangeCount === 0) {
    return null;
  }
  
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  
  // Make sure there is an actual selection with width/height
  if (rect.width === 0 && rect.height === 0) {
    return null;
  }
  
  return {
    x: rect.left + (rect.width / 2),
    y: rect.top
  };
};

// Handle text selection
const handleSelectionChange = () => {
  if (!textareaRef.current) return;
  
  const textarea = textareaRef.current;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  
  setSelectionStart(start);
  setSelectionEnd(end);
  
  // Only show format menu if text is actually selected
  if (start !== end) {
    // Get text coordinates using the selection API
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      
      if (rect.width > 0 || rect.height > 0) {
        setSelectionCoords({
          x: rect.left + (rect.width / 2),
          y: rect.top
        });
        setShowFormatMenu(true);
      }
    }
  } else {
    // No text selected, hide the menu
    setShowFormatMenu(false);
  }
};

// Handle mouseup to detect selections
const handleMouseUp = () => {
  setTimeout(handleSelectionChange, 0);
};

// Handle mousedown to capture potential start of new selection
const handleMouseDown = () => {
  // If we're clicking elsewhere, hide the menu
  setShowFormatMenu(false);
};

export default RichTextEditor;
