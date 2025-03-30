
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit, Eye, Save, X, Bold, Italic, Code, Table, Image, List, ListOrdered, Link, Heading1, Heading2, Quote } from 'lucide-react';
import { RichTextEditorProps } from '@/types/course';
import { toast } from "@/components/ui/use-toast";
import { marked } from 'marked';

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent,
  onSave,
  onCancel,
  isMarkdownMode = false
}) => {
  const [content, setContent] = useState(initialContent || '');
  const [activeTab, setActiveTab] = useState<string>('edit');
  const [editorMode, setEditorMode] = useState<'html' | 'markdown'>(isMarkdownMode ? 'markdown' : 'html');
  const [selectionStart, setSelectionStart] = useState<number>(0);
  const [selectionEnd, setSelectionEnd] = useState<number>(0);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    // Store current selection for formatting buttons
    if (textareaRef.current) {
      setSelectionStart(textareaRef.current.selectionStart);
      setSelectionEnd(textareaRef.current.selectionEnd);
    }
  };

  const handleSave = () => {
    let finalContent = content;
    
    // If in markdown mode, convert markdown to HTML before saving
    if (editorMode === 'markdown') {
      try {
        finalContent = marked.parse(content, { async: false }) as string;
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

  // For preview, render HTML directly if in HTML mode, or convert markdown to HTML if in markdown mode
  const getPreviewContent = () => {
    if (editorMode === 'html') {
      return content;
    } else {
      try {
        return marked.parse(content, { async: false }) as string;
      } catch (error) {
        return `<p class="text-red-500">Error rendering markdown: ${error instanceof Error ? error.message : 'Unknown error'}</p>`;
      }
    }
  };

  // Format selection helper functions
  const insertAtCursor = (before: string, after: string = '') => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const currentContent = content;
    const start = selectionStart;
    const end = selectionEnd;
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
  };

  // Format buttons for Markdown mode
  const renderMarkdownFormatButtons = () => {
    return (
      <div className="flex flex-wrap gap-1 mb-2 p-1 border-b">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('**', '**')}
          title="Bold (Ctrl+B)"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('*', '*')}
          title="Italic (Ctrl+I)"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('`', '`')}
          title="Inline Code"
        >
          <Code className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('\n\n```\n', '\n```\n')}
          title="Code Block"
        >
          <Code className="h-4 w-4" /> Block
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('# ', '')}
          title="Heading 1"
        >
          <Heading1 className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('## ', '')}
          title="Heading 2"
        >
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('[', '](url)')}
          title="Link"
        >
          <Link className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('\n- ', '')}
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('\n1. ', '')}
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('> ', '')}
          title="Quote"
        >
          <Quote className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('![Alt text](', ')')}
          title="Image"
        >
          <Image className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('\n\n| Header 1 | Header 2 |\n| --- | --- |\n| Cell 1 | Cell 2 |\n| Cell 3 | Cell 4 |\n\n')}
          title="Table"
        >
          <Table className="h-4 w-4" />
        </Button>
      </div>
    );
  };

  // Format buttons for HTML mode
  const renderHtmlFormatButtons = () => {
    return (
      <div className="flex flex-wrap gap-1 mb-2 p-1 border-b">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<strong>', '</strong>')}
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<em>', '</em>')}
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<code>', '</code>')}
          title="Inline Code"
        >
          <Code className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<pre><code>\n', '\n</code></pre>')}
          title="Code Block"
        >
          <Code className="h-4 w-4" /> Block
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<h1>', '</h1>')}
          title="Heading 1"
        >
          <Heading1 className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<h2>', '</h2>')}
          title="Heading 2"
        >
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<a href="url">', '</a>')}
          title="Link"
        >
          <Link className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<ul>\n  <li>', '</li>\n</ul>')}
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<ol>\n  <li>', '</li>\n</ol>')}
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor('<blockquote>', '</blockquote>')}
          title="Quote"
        >
          <Quote className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => insertAtCursor('<img src="url" alt="description" />')}
          title="Image"
        >
          <Image className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => insertAtCursor(`<table>
  <thead>
    <tr>
      <th>Header 1</th>
      <th>Header 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Cell 1</td>
      <td>Cell 2</td>
    </tr>
    <tr>
      <td>Cell 3</td>
      <td>Cell 4</td>
    </tr>
  </tbody>
</table>`)}
          title="Table"
        >
          <Table className="h-4 w-4" />
        </Button>
      </div>
    );
  };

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
        // Add more shortcuts as needed
      }
    }
  };

  // Track selection changes
  const handleSelectionChange = () => {
    if (textareaRef.current) {
      setSelectionStart(textareaRef.current.selectionStart);
      setSelectionEnd(textareaRef.current.selectionEnd);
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
          {editorMode === 'markdown' ? renderMarkdownFormatButtons() : renderHtmlFormatButtons()}
          
          <div className="text-sm text-muted-foreground mb-2">
            {editorMode === 'markdown' 
              ? 'Add Markdown content for your lesson. Basic formatting like **bold**, *italic*, and # headings are supported.'
              : 'Add HTML content for your lesson. You can use HTML tags for formatting.'}
          </div>
          <Textarea
            ref={textareaRef}
            value={content}
            onChange={handleContentChange}
            onKeyDown={handleKeyDown}
            onSelect={handleSelectionChange}
            onClick={handleSelectionChange}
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
            dangerouslySetInnerHTML={{ __html: getPreviewContent() }}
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
                </div>
                <div>
                  <p><code>[link](https://example.com)</code></p>
                  <p><code>![image](image-url.jpg)</code></p>
                  <p><code>- list item</code></p>
                  <p><code>1. numbered item</code></p>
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
