
import React, { useRef, useEffect, useState } from 'react';
import { Bold, Italic, Code, Link, Heading1, Heading2, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ContentFormatMenuProps {
  isMarkdownMode: boolean;
  onFormatClick: (format: string, before: string, after?: string) => void;
  selectionCoords: { x: number; y: number } | null;
  isVisible: boolean;
}

const ContentFormatMenu: React.FC<ContentFormatMenuProps> = ({
  isMarkdownMode,
  onFormatClick,
  selectionCoords,
  isVisible
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  // Update menu position when selection changes
  useEffect(() => {
    if (selectionCoords && isVisible) {
      const { x, y } = selectionCoords;
      // Position the menu above the selection
      setMenuPosition({
        top: y - (menuRef.current?.offsetHeight || 0) - 10, // Position above selection with 10px gap
        left: x
      });
    }
  }, [selectionCoords, isVisible]);

  // Format options for Markdown mode
  const markdownFormatOptions = [
    { icon: <Bold size={16} />, title: "Bold", before: '**', after: '**' },
    { icon: <Italic size={16} />, title: "Italic", before: '*', after: '*' },
    { icon: <Code size={16} />, title: "Code", before: '`', after: '`' },
    { icon: <Heading1 size={16} />, title: "Heading 1", before: '# ' },
    { icon: <Heading2 size={16} />, title: "Heading 2", before: '## ' },
    { icon: <Link size={16} />, title: "Link", before: '[', after: '](url)' },
    { icon: <Quote size={16} />, title: "Quote", before: '> ' },
  ];

  // Format options for HTML mode
  const htmlFormatOptions = [
    { icon: <Bold size={16} />, title: "Bold", before: '<strong>', after: '</strong>' },
    { icon: <Italic size={16} />, title: "Italic", before: '<em>', after: '</em>' },
    { icon: <Code size={16} />, title: "Code", before: '<code>', after: '</code>' },
    { icon: <Heading1 size={16} />, title: "Heading 1", before: '<h1>', after: '</h1>' },
    { icon: <Heading2 size={16} />, title: "Heading 2", before: '<h2>', after: '</h2>' },
    { icon: <Link size={16} />, title: "Link", before: '<a href="url">', after: '</a>' },
    { icon: <Quote size={16} />, title: "Quote", before: '<blockquote>', after: '</blockquote>' },
  ];

  const formatOptions = isMarkdownMode ? markdownFormatOptions : htmlFormatOptions;

  if (!isVisible) return null;

  return (
    <div 
      ref={menuRef}
      className="absolute bg-white dark:bg-gray-800 border rounded-md shadow-lg p-1 z-50 flex"
      style={{ 
        top: `${menuPosition.top}px`, 
        left: `${menuPosition.left}px`,
        transform: 'translateX(-50%)', // Center horizontally
      }}
    >
      {formatOptions.map((option, index) => (
        <Button
          key={index}
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          title={option.title}
          onClick={() => onFormatClick(option.title.toLowerCase(), option.before, option.after)}
        >
          {option.icon}
        </Button>
      ))}
    </div>
  );
};

export default ContentFormatMenu;
