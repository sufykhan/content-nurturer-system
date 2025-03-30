
import React from 'react';

type EditorMode = 'html' | 'markdown';

interface UseEditorKeyboardShortcutsProps {
  editorMode: EditorMode;
  insertAtCursor: (before: string, after?: string) => void;
  setShowFormatMenu: (show: boolean) => void;
}

export function useEditorKeyboardShortcuts({ 
  editorMode, 
  insertAtCursor, 
  setShowFormatMenu 
}: UseEditorKeyboardShortcutsProps) {
  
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
        case 'h':
          e.preventDefault();
          if (editorMode === 'markdown') {
            insertAtCursor('# ');
          } else {
            insertAtCursor('<h1>', '</h1>');
          }
          break;
        // Add more shortcuts as needed
      }
    } else if (e.key === 'Escape') {
      // Hide the format menu when Escape is pressed
      setShowFormatMenu(false);
    }
  };

  return { handleKeyDown };
}
