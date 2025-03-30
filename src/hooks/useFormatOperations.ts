
import { RefObject, useState } from 'react';

export function useFormatOperations(
  textareaRef: RefObject<HTMLTextAreaElement>, 
  content: string, 
  setContent: (content: string) => void,
  setShowFormatMenu: (show: boolean) => void
) {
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

  return {
    insertAtCursor,
    handleFormatClick
  };
}
