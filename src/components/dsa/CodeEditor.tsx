
import React from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CodeEditorProps {
  defaultValue: string;
  onChange: (code: string) => void;
  language?: string;
  onLanguageChange?: (language: string) => void;
  availableLanguages?: string[];
}

const CodeEditor: React.FC<CodeEditorProps> = ({ 
  defaultValue, 
  onChange, 
  language = 'javascript',
  onLanguageChange,
  availableLanguages = ['javascript', 'python', 'java', 'cpp', 'c']
}) => {
  const { theme } = useTheme();
  const editorTheme = theme === 'dark' ? 'vs-dark' : 'vs';
  
  const languageDisplayNames: Record<string, string> = {
    javascript: 'JavaScript',
    python: 'Python',
    java: 'Java',
    cpp: 'C++',
    c: 'C',
    typescript: 'TypeScript'
  };

  return (
    <div className="w-full border rounded-md overflow-hidden">
      <div className="bg-muted px-4 py-2 border-b flex items-center justify-between">
        {onLanguageChange ? (
          <Select 
            value={language} 
            onValueChange={(value) => onLanguageChange(value)}
          >
            <SelectTrigger className="w-[180px] h-8">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              {availableLanguages.map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {languageDisplayNames[lang] || lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <span className="text-sm font-medium">
            {languageDisplayNames[language] || language}
          </span>
        )}
      </div>
      <textarea
        defaultValue={defaultValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-64 p-4 font-mono text-sm bg-background focus:outline-none resize-y"
        placeholder={`Write your ${languageDisplayNames[language] || language} solution here...`}
        spellCheck="false"
      />
    </div>
  );
};

export default CodeEditor;
