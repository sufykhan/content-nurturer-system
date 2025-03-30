
import React from 'react';

interface EditorPreviewProps {
  previewContent: string;
}

const EditorPreview = ({ previewContent }: EditorPreviewProps) => {
  return (
    <div>
      <div className="p-4 border-b bg-muted/50 text-sm text-muted-foreground">
        Preview of how the content will appear to students
      </div>
      <div 
        className="prose prose-sm sm:prose lg:prose-lg max-w-none p-6 prose-headings:font-semibold prose-headings:text-primary
                  prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-md prose-img:shadow-md
                  prose-pre:bg-slate-800 dark:prose-pre:bg-slate-900 prose-pre:text-white dark:prose-pre:text-slate-100 prose-pre:p-4 prose-pre:rounded-lg
                  prose-code:text-rose-500 dark:prose-code:text-rose-400 prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:p-0.5 prose-code:rounded
                  prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
                  prose-strong:font-bold prose-strong:text-primary-800
                  prose-table:border-collapse prose-td:border prose-td:border-slate-300 prose-td:p-2
                  prose-th:bg-slate-100 dark:prose-th:bg-slate-700 prose-th:border prose-th:border-slate-300 prose-th:p-2
                  dark:prose-invert min-h-[400px]"
        dangerouslySetInnerHTML={{ __html: previewContent }}
      />
    </div>
  );
};

export default EditorPreview;
