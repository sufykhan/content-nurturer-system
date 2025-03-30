
import React from 'react';

interface EditorFooterProps {
  editorMode: 'html' | 'markdown';
}

const EditorFooter: React.FC<EditorFooterProps> = ({ editorMode }) => {
  return (
    <div className="p-4 bg-muted/20 border-t">
      <p className="text-sm text-muted-foreground">
        {editorMode === 'markdown'
          ? 'Pro tip: Select text to format it with the floating toolbar, or use keyboard shortcuts like Ctrl+B for bold and Ctrl+I for italic.'
          : 'Pro tip: Select text to format it with the floating toolbar, or use keyboard shortcuts like Ctrl+B for bold and Ctrl+I for italic.'}
      </p>
    </div>
  );
};

export default EditorFooter;
