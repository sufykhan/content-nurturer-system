
import React, { useRef, useEffect, useState } from 'react';
import { Bold, Italic, Code, Link, Heading1, Heading2, Quote, List, Image, Table } from 'lucide-react';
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
      
      // Calculate the fixed position relative to viewport
      const menuHeight = menuRef.current?.offsetHeight || 40;
      const menuWidth = menuRef.current?.offsetWidth || 200;
      
      // Position the menu above the selection with adjustments
      // Ensure it doesn't go off screen
      const windowWidth = window.innerWidth;
      const adjustedLeft = Math.min(Math.max(x - (menuWidth / 2), 10), windowWidth - menuWidth - 10);
      
      setMenuPosition({
        top: Math.max(y - menuHeight - 10, 10), // 10px min from top
        left: adjustedLeft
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
    { icon: <List size={16} />, title: "List", before: '- ' },
    { icon: <Link size={16} />, title: "Link", before: '[', after: '](url)' },
    { icon: <Image size={16} />, title: "Image", before: '![alt](', after: ')' },
    { icon: <Quote size={16} />, title: "Quote", before: '> ' },
    { icon: <Table size={16} />, title: "Table", before: '| Header 1 | Header 2 |\n| --- | --- |\n| Cell 1 | Cell 2 |\n' },
  ];

  // Format options for HTML mode
  const htmlFormatOptions = [
    { icon: <Bold size={16} />, title: "Bold", before: '<strong>', after: '</strong>' },
    { icon: <Italic size={16} />, title: "Italic", before: '<em>', after: '</em>' },
    { icon: <Code size={16} />, title: "Code", before: '<code>', after: '</code>' },
    { icon: <Heading1 size={16} />, title: "Heading 1", before: '<h1>', after: '</h1>' },
    { icon: <Heading2 size={16} />, title: "Heading 2", before: '<h2>', after: '</h2>' },
    { icon: <List size={16} />, title: "List", before: '<ul><li>', after: '</li></ul>' },
    { icon: <Link size={16} />, title: "Link", before: '<a href="url">', after: '</a>' },
    { icon: <Image size={16} />, title: "Image", before: '<img src="url" alt="description" />' },
    { icon: <Quote size={16} />, title: "Quote", before: '<blockquote>', after: '</blockquote>' },
    { icon: <Table size={16} />, title: "Table", before: '<table><tr><th>Header 1</th><th>Header 2</th></tr><tr><td>Cell 1</td><td>Cell 2</td></tr></table>' },
  ];

  const formatOptions = isMarkdownMode ? markdownFormatOptions : htmlFormatOptions;

  if (!isVisible) return null;

  return (
    <div 
      ref={menuRef}
      className="fixed bg-white dark:bg-gray-800 border rounded-md shadow-lg p-1 z-50 flex flex-wrap"
      style={{ 
        top: `${menuPosition.top}px`, 
        left: `${menuPosition.left}px`,
        maxWidth: '300px',
        transition: 'opacity 0.2s ease',
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      {formatOptions.map((option, index) => (
        <Button
          key={index}
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
          title={option.title}
          onClick={(e) => {
            e.stopPropagation();
            onFormatClick(option.title.toLowerCase(), option.before, option.after);
          }}
        >
          {option.icon}
        </Button>
      ))}
    </div>
  );
};

export default ContentFormatMenu;
