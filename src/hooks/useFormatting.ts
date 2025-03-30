
import { useState, useRef, useEffect } from 'react';

interface UseFormattingProps {
  content: string;
  setContent: (content: string) => void;
  isMarkdownMode: boolean;
}

export const useFormatting = ({ content, setContent, isMarkdownMode }: UseFormattingProps) => {
  const [selectionStart, setSelectionStart] = useState<number>(0);
  const [selectionEnd, setSelectionEnd] = useState<number>(0);
  const [showFormatMenu, setShowFormatMenu] = useState(false);
  const [selectionCoords, setSelectionCoords] = useState<{ x: number; y: number } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const insertAtCursor = (before: string, after: string = '') => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    
    const newContent = 
      content.substring(0, start) + 
      before + selectedText + after + 
      content.substring(end);
    
    setContent(newContent);
    
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + selectedText.length + after.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
    
    setShowFormatMenu(false);
  };

  const handleFormatClick = (format: string, before: string, after: string = '') => {
    insertAtCursor(before, after);
  };

  const insertCodeBlock = () => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    
    let codeBlock;
    if (isMarkdownMode) {
      codeBlock = '\n```javascript\n' + (selectedText || 'Your code here') + '\n```\n';
    } else {
      codeBlock = '\n<pre><code class="language-javascript">' + (selectedText || 'Your code here') + '</code></pre>\n';
    }
    
    const newContent = 
      content.substring(0, start) + 
      codeBlock + 
      content.substring(end);
    
    setContent(newContent);
    
    setTimeout(() => {
      textarea.focus();
      const cursorPos = start + (isMarkdownMode ? 14 : 38) + (selectedText ? 0 : 'Your code here'.length);
      textarea.setSelectionRange(cursorPos, cursorPos + (selectedText ? selectedText.length : 0));
    }, 0);
    
    setShowFormatMenu(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          if (isMarkdownMode) {
            insertAtCursor('**', '**');
          } else {
            insertAtCursor('<strong>', '</strong>');
          }
          break;
        case 'i':
          e.preventDefault();
          if (isMarkdownMode) {
            insertAtCursor('*', '*');
          } else {
            insertAtCursor('<em>', '</em>');
          }
          break;
        case 'k':
          e.preventDefault();
          if (isMarkdownMode) {
            insertAtCursor('[', '](url)');
          } else {
            insertAtCursor('<a href="url">', '</a>');
          }
          break;
        case '`':
          e.preventDefault();
          insertCodeBlock();
          break;
      }
    } else if (e.key === 'Escape') {
      setShowFormatMenu(false);
    }
  };

  const handleSelectionChange = () => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    
    setSelectionStart(start);
    setSelectionEnd(end);
    
    if (start !== end) {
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
      setShowFormatMenu(false);
    }
  };

  const handleMouseUp = () => {
    setTimeout(handleSelectionChange, 0);
  };
  
  const handleMouseDown = () => {
    setShowFormatMenu(false);
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.addEventListener('mouseup', handleMouseUp);
      textarea.addEventListener('keyup', handleSelectionChange);
      
      document.addEventListener('selectstart', () => {
        setShowFormatMenu(false);
      });
      
      return () => {
        textarea.removeEventListener('mouseup', handleMouseUp);
        textarea.removeEventListener('keyup', handleSelectionChange);
        document.removeEventListener('selectstart', () => {});
      };
    }
  }, []);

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

  return {
    textareaRef,
    selectionStart,
    selectionEnd,
    showFormatMenu,
    selectionCoords,
    handleFormatClick,
    insertCodeBlock,
    handleKeyDown,
    handleMouseUp,
    handleMouseDown,
    handleSelectionChange
  };
};
