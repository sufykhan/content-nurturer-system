
import React from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';

interface CodeEditorProps {
  defaultValue: string;
  onChange: (code: string) => void;
  language?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ 
  defaultValue, 
  onChange, 
  language = 'javascript' 
}) => {
  const { theme } = useTheme();
  const editorTheme = theme === 'dark' ? 'vs-dark' : 'vs';

  // This is a simplified version - in a real app we'd use Monaco Editor or CodeMirror
  return (
    <div className="w-full border rounded-md overflow-hidden">
      <div className="bg-muted px-4 py-2 border-b">
        <span className="text-sm font-medium">{language}</span>
      </div>
      <textarea
        defaultValue={defaultValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-64 p-4 font-mono text-sm bg-background focus:outline-none resize-y"
        placeholder={`Write your ${language} solution here...`}
      />
    </div>
  );
};

export default CodeEditor;
