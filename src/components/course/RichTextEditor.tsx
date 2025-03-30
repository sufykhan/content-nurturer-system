
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit, Eye, Save, X, Copy, Check } from 'lucide-react';
import { RichTextEditorProps } from '@/types/course';
import { toast } from "@/components/ui/use-toast";
import { marked } from 'marked';
import DOMPurify from 'dompurify';

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent,
  onSave,
  onCancel,
  isMarkdownMode = false
}) => {
  const [content, setContent] = useState(initialContent || '');
  const [activeTab, setActiveTab] = useState<string>('edit');
  const [editorMode, setEditorMode] = useState<'html' | 'markdown'>(isMarkdownMode ? 'markdown' : 'html');
  const [previewContent, setPreviewContent] = useState('');
  const [copied, setCopied] = useState(false);
  
  useEffect(() => {
    updatePreviewContent();
  }, [content, editorMode]);
  
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const updatePreviewContent = async () => {
    if (editorMode === 'html') {
      setPreviewContent(DOMPurify.sanitize(content));
    } else {
      try {
        const rawHtml = await marked.parse(content);
        setPreviewContent(DOMPurify.sanitize(rawHtml, {
          USE_PROFILES: { html: true },
          ALLOWED_TAGS: [
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'p', 'a', 'ul', 'ol',
            'nl', 'li', 'b', 'i', 'strong', 'em', 'strike', 'code', 'hr', 'br', 'div',
            'table', 'thead', 'caption', 'tbody', 'tr', 'th', 'td', 'pre', 'img', 'span'
          ],
          ALLOWED_ATTR: ['href', 'name', 'target', 'class', 'id', 'src', 'alt', 'title']
        }));
      } catch (error) {
        setPreviewContent(`<p class="text-red-500">Error rendering markdown: ${error instanceof Error ? error.message : 'Unknown error'}</p>`);
      }
    }
  };

  const handleSave = async () => {
    let finalContent = content;
    
    if (editorMode === 'markdown') {
      finalContent = content;
      console.log("Saving markdown content:", finalContent.substring(0, 100) + "...");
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

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copied to clipboard",
        description: "Content has been copied to your clipboard.",
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Could not copy content to clipboard.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="border shadow-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="text-lg font-medium">Lesson Content Editor</h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleEditorMode}
            className="flex items-center gap-2"
          >
            {editorMode === 'html' ? 'Switch to Markdown' : 'Switch to HTML'}
          </Button>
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
              Edit {editorMode === 'markdown' ? 'Markdown' : 'HTML'}
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="edit" className="p-4">
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm text-muted-foreground">
              {editorMode === 'markdown' 
                ? 'Add Markdown content for your lesson. Basic formatting like **bold**, *italic*, and # headings are supported.'
                : 'Add HTML content for your lesson. You can use HTML tags for formatting.'}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={copyToClipboard}
              className="flex items-center gap-1"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
          <Textarea
            value={content}
            onChange={handleContentChange}
            className="min-h-[400px] font-mono text-sm"
            placeholder={editorMode === 'markdown' 
              ? '# Lesson Title\n\nYour **markdown** content here...'
              : '<h1>Lesson Title</h1>\n<p>Your content here...</p>'}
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
            dangerouslySetInnerHTML={{ __html: previewContent }}
          />
        </TabsContent>
      </Tabs>

      {editorMode === 'markdown' && (
        <div className="p-4 bg-muted/20 border-t">
          <details>
            <summary className="cursor-pointer text-sm font-medium">Markdown Cheat Sheet</summary>
            <div className="mt-2 text-sm space-y-2 max-w-2xl">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p><code># Heading 1</code></p>
                  <p><code>## Heading 2</code></p>
                  <p><code>**bold**</code></p>
                  <p><code>*italic*</code></p>
                  <p><code>`code`</code></p>
                  <p><code>- Unordered list item</code></p>
                  <p><code>1. Ordered list item</code></p>
                </div>
                <div>
                  <p><code>[Link text](https://example.com)</code></p>
                  <p><code>![Image alt](image-url.jpg)</code></p>
                  <p><code>{'> Blockquote text'}</code></p>
                  <p><code>```code block```</code></p>
                  <p><code>| Table | Header |</code><br/><code>|-------|--------|</code><br/><code>| Cell  | Cell   |</code></p>
                </div>
              </div>
            </div>
          </details>
        </div>
      )}
    </Card>
  );
};

export default RichTextEditor;
