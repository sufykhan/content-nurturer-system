
import React from 'react';

interface EditorFooterProps {
  editorMode: 'html' | 'markdown';
}

const EditorFooter: React.FC<EditorFooterProps> = ({ editorMode }) => {
  return (
    <div className="p-4 bg-muted/20 border-t">
      <p className="text-sm text-muted-foreground">
        {editorMode === 'markdown'
          ? 'Pro tip: Select text to format it with the floating toolbar. Keyboard shortcuts: Ctrl+B (bold), Ctrl+I (italic), Ctrl+H (heading).'
          : 'Pro tip: Select text to format it with the floating toolbar. Keyboard shortcuts: Ctrl+B (bold tags), Ctrl+I (italic tags), Ctrl+H (heading tags).'}
      </p>
    </div>
  );
};

export default EditorFooter;
