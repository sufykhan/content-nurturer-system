
import { RefObject, useEffect, useState } from 'react';

interface SelectionCoords {
  x: number;
  y: number;
}

export function useTextSelection(textareaRef: RefObject<HTMLTextAreaElement>) {
  const [selectionStart, setSelectionStart] = useState<number>(0);
  const [selectionEnd, setSelectionEnd] = useState<number>(0);
  const [showFormatMenu, setShowFormatMenu] = useState(false);
  const [selectionCoords, setSelectionCoords] = useState<SelectionCoords | null>(null);

  const getSelectionCoordinates = (): SelectionCoords | null => {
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

  const handleMouseUp = () => {
    setTimeout(handleSelectionChange, 0);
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

  return {
    selectionStart,
    selectionEnd,
    showFormatMenu,
    setShowFormatMenu,
    selectionCoords,
    handleMouseUp,
    handleSelectionChange
  };
}
