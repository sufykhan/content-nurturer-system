
import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import ContentFormatMenu from '../course/ContentFormatMenu';

interface EditorContentProps {
  content: string;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  isMarkdownMode: boolean;
  handleContentChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  handleSelectionChange: () => void;
  handleMouseUp: () => void;
  handleMouseDown: () => void;
  onFormatClick: (format: string, before: string, after?: string) => void;
  showFormatMenu: boolean;
  selectionCoords: { x: number; y: number } | null;
}

const EditorContent = ({
  content,
  textareaRef,
  isMarkdownMode,
  handleContentChange,
  handleKeyDown,
  handleSelectionChange,
  handleMouseUp,
  handleMouseDown,
  onFormatClick,
  showFormatMenu,
  selectionCoords
}: EditorContentProps) => {
  return (
    <div className="p-4 relative">
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          onKeyDown={handleKeyDown}
          onSelect={handleSelectionChange}
          onMouseUp={handleMouseUp}
          onMouseDown={handleMouseDown}
          className="min-h-[400px] font-mono text-sm"
          placeholder={isMarkdownMode 
            ? '# Title\n\nYour **markdown** content here...\n\n```\nCode blocks are supported with triple backticks\n```'
            : '<h1>Title</h1>\n<p>Your content here...</p>\n<pre><code>Code blocks are supported</code></pre>'}
        />
      </div>
      
      <ContentFormatMenu 
        isMarkdownMode={isMarkdownMode}
        onFormatClick={onFormatClick}
        selectionCoords={selectionCoords}
        isVisible={showFormatMenu}
      />
    </div>
  );
};

export default EditorContent;
