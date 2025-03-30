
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

  const getSelectionCoordinates = (textarea: HTMLTextAreaElement): SelectionCoords | null => {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    
    if (start === end) return null;
    
    // Use the textarea's position to calculate coordinates
    const textareaRect = textarea.getBoundingClientRect();
    
    // This is a simple approximation - in a real implementation we would
    // need to calculate exact position based on text metrics
    return {
      x: textareaRect.left + 50,
      y: textareaRect.top + 30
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
      const coords = getSelectionCoordinates(textarea);
      if (coords) {
        setSelectionCoords(coords);
        setShowFormatMenu(true);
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
      
      return () => {
        textarea.removeEventListener('mouseup', handleMouseUp);
        textarea.removeEventListener('keyup', handleSelectionChange);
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
