
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { TabsContent } from '@/components/ui/tabs';
import { RichTextEditorProps } from '@/types/course';
import { toast } from "@/components/ui/use-toast";
import { marked } from 'marked';
import EditorToolbar from './EditorToolbar';
import EditorContent from './EditorContent';
import EditorPreview from './EditorPreview';
import EditorFooter from './EditorFooter';

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent,
  onSave,
  onCancel,
  isMarkdownMode = false
}) => {
  const [content, setContent] = useState(initialContent || '');
  const [activeTab, setActiveTab] = useState<string>('edit');
  const [editorMode, setEditorMode] = useState<'html' | 'markdown'>(isMarkdownMode ? 'markdown' : 'html');
  
  const handleSave = () => {
    let finalContent = content;
    
    // If in markdown mode, convert markdown to HTML before saving
    if (editorMode === 'markdown') {
      try {
        finalContent = marked.parse(content) as string;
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

  return (
    <Card className="border shadow-sm overflow-hidden">
      <EditorToolbar
        editorMode={editorMode}
        toggleEditorMode={toggleEditorMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSave={handleSave}
        onCancel={onCancel}
      />

      <TabsContent value="edit" className="p-4 relative">
        <EditorContent
          content={content}
          setContent={setContent}
          editorMode={editorMode}
        />
      </TabsContent>

      <TabsContent value="preview" className="border-0 p-0">
        <EditorPreview content={content} editorMode={editorMode} />
      </TabsContent>

      <EditorFooter editorMode={editorMode} />
    </Card>
  );
};

export default RichTextEditor;
