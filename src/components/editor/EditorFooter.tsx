
import React from 'react';

interface EditorFooterProps {
  isMarkdownMode: boolean;
}

const EditorFooter = ({ isMarkdownMode }: EditorFooterProps) => {
  return (
    <div className="p-4 bg-muted/20 border-t">
      <p className="text-sm text-muted-foreground">
        {isMarkdownMode
          ? 'Pro tip: Ctrl+` to insert a code block, or use triple backticks (```) for multi-line code. Use Ctrl+B for bold and Ctrl+I for italic.'
          : 'Pro tip: Ctrl+` to insert a code block, or use <pre><code> tags for multi-line code. Use Ctrl+B for bold and Ctrl+I for italic.'}
      </p>
    </div>
  );
};

export default EditorFooter;
