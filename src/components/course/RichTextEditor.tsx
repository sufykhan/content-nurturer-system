
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, Edit, Save, X } from 'lucide-react';
import { RichTextEditorProps } from '@/types/course';
import { toast } from "@/components/ui/use-toast";

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent,
  onSave,
  onCancel
}) => {
  const [content, setContent] = useState(initialContent || '');
  const [activeTab, setActiveTab] = useState<string>('edit');

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleSave = () => {
    onSave(content);
    toast({
      title: "Content Saved",
      description: "The lesson content has been saved successfully.",
    });
  };

  return (
    <Card className="border shadow-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="text-lg font-medium">Lesson Content Editor</h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="flex items-center gap-2"
          >
            <X className="h-4 w-4" />
            Cancel
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleSave}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="edit" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="px-4 pt-2 border-b">
          <TabsList className="grid w-60 grid-cols-2">
            <TabsTrigger value="edit" className="flex items-center gap-2">
              <Edit className="h-4 w-4" />
              Edit HTML
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="edit" className="p-4">
          <div className="text-sm text-muted-foreground mb-2">
            Add HTML content for your lesson. You can use HTML tags for formatting.
          </div>
          <Textarea
            value={content}
            onChange={handleContentChange}
            className="min-h-[400px] font-mono text-sm"
            placeholder="<h1>Lesson Title</h1>
<p>Your content here...</p>"
          />
        </TabsContent>

        <TabsContent value="preview" className="border-0 p-0">
          <div className="p-4 border-b bg-muted/50 text-sm text-muted-foreground">
            Preview of how the content will appear to students
          </div>
          <div 
            className="prose prose-sm sm:prose lg:prose-lg max-w-none p-6 prose-headings:font-semibold prose-headings:text-primary
                      prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-md prose-img:shadow-md
                      prose-pre:bg-slate-100 dark:prose-pre:bg-slate-800 prose-pre:p-4 prose-pre:rounded-lg
                      prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
                      prose-strong:font-bold prose-strong:text-primary-800 prose-code:text-rose-500 dark:prose-code:text-rose-400
                      prose-table:border-collapse prose-td:border prose-td:border-slate-300 prose-td:p-2
                      prose-th:bg-slate-100 dark:prose-th:bg-slate-700 prose-th:border prose-th:border-slate-300 prose-th:p-2
                      dark:prose-invert min-h-[400px]"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </TabsContent>
      </Tabs>
    </Card>
  );
};

export default RichTextEditor;
