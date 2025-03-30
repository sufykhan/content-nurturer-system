
import React from 'react';
import { Button } from '@/components/ui/button';
import { X, Save, Edit, Eye, Code } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';

interface EditorToolbarProps {
  title?: string;
  activeTab: string;
  isMarkdownMode: boolean;
  theme: string;
  onSave: () => void;
  onCancel: () => void;
  onToggleTheme: () => void;
  onToggleEditorMode: () => void;
  onInsertCodeBlock: () => void;
  onTabChange: (value: string) => void;
}

const EditorToolbar = ({
  title = "Content Editor",
  activeTab,
  isMarkdownMode,
  theme,
  onSave,
  onCancel,
  onToggleTheme,
  onToggleEditorMode,
  onInsertCodeBlock,
  onTabChange
}: EditorToolbarProps) => {
  const { user, hasRole } = useAuth();
  const canEdit = hasRole(['admin', 'instructor']);

  return (
    <>
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="text-lg font-medium">{title}</h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            className="flex items-center gap-2"
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </Button>
          {canEdit && (
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleEditorMode}
              className="flex items-center gap-2"
            >
              {isMarkdownMode ? 'Switch to HTML' : 'Switch to Markdown'}
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="flex items-center gap-2"
          >
            <X className="h-4 w-4" />
            Cancel
          </Button>
          {canEdit && (
            <Button
              variant="default"
              size="sm"
              onClick={onSave}
              className="flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          )}
        </div>
      </div>

      <div className="px-4 pt-2 border-b">
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
          <TabsList className="grid w-60 grid-cols-2">
            <TabsTrigger value="edit" className="flex items-center gap-2">
              <Edit className="h-4 w-4" />
              Edit {isMarkdownMode ? 'Markdown' : 'HTML'}
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {activeTab === 'edit' && canEdit && (
        <div className="text-sm text-muted-foreground mb-2 p-4 flex justify-between items-center">
          <span>
            {isMarkdownMode 
              ? 'Select text to see formatting options. Basic Markdown is supported.'
              : 'Select text to see formatting options. HTML tags are supported.'}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={onInsertCodeBlock}
            className="flex items-center gap-2"
          >
            <Code className="h-4 w-4" />
            Insert Code Block
          </Button>
        </div>
      )}
    </>
  );
};

export default EditorToolbar;
