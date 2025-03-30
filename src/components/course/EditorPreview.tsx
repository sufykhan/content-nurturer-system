
import React from 'react';
import { marked } from 'marked';

interface EditorPreviewProps {
  content: string;
  editorMode: 'html' | 'markdown';
}

const EditorPreview: React.FC<EditorPreviewProps> = ({ content, editorMode }) => {
  // For preview, render HTML directly if in HTML mode, or convert markdown to HTML if in markdown mode
  const getPreviewContent = () => {
    if (editorMode === 'html') {
      return content;
    } else {
      try {
        return marked.parse(content) as string;
      } catch (error) {
        return `<p class="text-red-500">Error rendering markdown: ${error instanceof Error ? error.message : 'Unknown error'}</p>`;
      }
    }
  };

  return (
    <>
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
    </>
  );
};

export default EditorPreview;
