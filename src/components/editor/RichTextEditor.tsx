
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { toast } from "@/components/ui/use-toast";
import { useTheme } from '../theme/ThemeProvider';
import { useFormatting } from '@/hooks/useFormatting';
import { useContentRenderer } from '@/hooks/useContentRenderer';
import EditorToolbar from './EditorToolbar';
import EditorContent from './EditorContent';
import EditorPreview from './EditorPreview';
import EditorFooter from './EditorFooter';
import { RichTextEditorProps } from '@/types/course';

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent,
  onSave,
  onCancel,
  isMarkdownMode = false
}) => {
  const { theme, toggleTheme } = useTheme();
  
  const [content, setContent] = useState(initialContent || '');
  const [activeTab, setActiveTab] = useState<string>('edit');
  const [editorMode, setEditorMode] = useState<'html' | 'markdown'>(isMarkdownMode ? 'markdown' : 'html');

  const { renderContent } = useContentRenderer({ 
    isMarkdownMode: editorMode === 'markdown' 
  });

  const {
    textareaRef,
    showFormatMenu,
    selectionCoords,
    handleFormatClick,
    insertCodeBlock,
    handleKeyDown,
    handleMouseUp,
    handleMouseDown,
    handleSelectionChange
  } = useFormatting({
    content,
    setContent,
    isMarkdownMode: editorMode === 'markdown'
  });

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleSave = () => {
    let finalContent = content;
    
    if (editorMode === 'markdown') {
      try {
        finalContent = renderContent(content);
        console.log("Converted markdown to HTML:", finalContent.substring(0, 100) + "...");
      } catch (error) {
        console.error("Error converting markdown to HTML:", error);
        toast({
          title: "Markdown Error",
          description: "There was an error converting your markdown to HTML.",
          variant: "destructive"
        });
        return;
      }
    }
    
    onSave(finalContent);
    toast({
      title: "Content Saved",
      description: "The lesson content has been saved successfully.",
    });
  };

  const toggleEditorMode = () => {
    setEditorMode(editorMode === 'html' ? 'markdown' : 'html');
    toast({
      title: `Switched to ${editorMode === 'html' ? 'Markdown' : 'HTML'} Mode`,
      description: `You are now editing in ${editorMode === 'html' ? 'Markdown' : 'HTML'} format.`,
    });
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const previewContent = renderContent(content);
  const editorThemeClass = theme === 'dark' ? 'editor-dark' : 'editor-light';

  return (
    <Card className={`border shadow-sm overflow-hidden ${editorThemeClass}`}>
      <EditorToolbar
        title="Lesson Content Editor"
        activeTab={activeTab}
        isMarkdownMode={editorMode === 'markdown'}
        theme={theme}
        onSave={handleSave}
        onCancel={onCancel}
        onToggleTheme={toggleTheme}
        onToggleEditorMode={toggleEditorMode}
        onInsertCodeBlock={insertCodeBlock}
        onTabChange={handleTabChange}
      />

      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsContent value="edit">
          <EditorContent
            content={content}
            textareaRef={textareaRef}
            isMarkdownMode={editorMode === 'markdown'}
            handleContentChange={handleContentChange}
            handleKeyDown={handleKeyDown}
            handleSelectionChange={handleSelectionChange}
            handleMouseUp={handleMouseUp}
            handleMouseDown={handleMouseDown}
            onFormatClick={handleFormatClick}
            showFormatMenu={showFormatMenu}
            selectionCoords={selectionCoords}
          />
        </TabsContent>

        <TabsContent value="preview" className="border-0 p-0">
          <EditorPreview previewContent={previewContent} />
        </TabsContent>
      </Tabs>

      <EditorFooter isMarkdownMode={editorMode === 'markdown'} />
    </Card>
  );
};

export default RichTextEditor;
