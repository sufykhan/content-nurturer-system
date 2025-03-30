
import React from 'react';
import { Button } from '@/components/ui/button';
import { Edit, Eye, Save, X } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface EditorToolbarProps {
  editorMode: 'html' | 'markdown';
  toggleEditorMode: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
  editorMode,
  toggleEditorMode,
  activeTab,
  setActiveTab,
  onSave,
  onCancel
}) => {
  return (
    <>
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
            onClick={onSave}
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
      </Tabs>
    </>
  );
};

export default EditorToolbar;
