
import React, { useRef, MouseEvent } from 'react';
import { Textarea } from '@/components/ui/textarea';
import ContentFormatMenu from './ContentFormatMenu';
import { useTextSelection } from '@/hooks/useTextSelection';
import { useFormatOperations } from '@/hooks/useFormatOperations';
import { useEditorKeyboardShortcuts } from '@/hooks/useEditorKeyboardShortcuts';

interface EditorContentProps {
  content: string;
  setContent: (content: string) => void;
  editorMode: 'html' | 'markdown';
}

const EditorContent: React.FC<EditorContentProps> = ({
  content,
  setContent,
  editorMode
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  
  const {
    showFormatMenu,
    setShowFormatMenu,
    selectionCoords,
    handleMouseUp,
    handleSelectionChange
  } = useTextSelection(textareaRef);

  const { handleFormatClick, insertAtCursor } = useFormatOperations(
    textareaRef,
    content,
    setContent,
    setShowFormatMenu
  );

  const { handleKeyDown } = useEditorKeyboardShortcuts({
    editorMode,
    insertAtCursor,
    setShowFormatMenu
  });

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleMouseDown = (e: MouseEvent) => {
    // If we're clicking elsewhere, hide the menu
    setShowFormatMenu(false);
  };

  // Use useEffect to add document click handler to hide menu when clicking outside
  React.useEffect(() => {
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
    
    document.addEventListener('mousedown', handleClickOutside as any);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside as any);
    };
  }, [showFormatMenu]);

  return (
    <>
      <div className="text-sm text-muted-foreground mb-2">
        {editorMode === 'markdown' 
          ? 'Select text to see formatting options. Basic Markdown is supported.'
          : 'Select text to see formatting options. HTML tags are supported.'}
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
            ? '# Lesson Title\n\nYour **markdown** content here...'
            : '<h1>Lesson Title</h1>\n<p>Your content here...</p>'}
        />
      </div>
      
      <ContentFormatMenu 
        isMarkdownMode={editorMode === 'markdown'}
        onFormatClick={handleFormatClick}
        selectionCoords={selectionCoords}
        isVisible={showFormatMenu}
      />
    </>
  );
};

export default EditorContent;
