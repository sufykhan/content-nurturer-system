
import React from 'react';
import { RichTextEditorProps } from '@/types/course';
import EditorComponent from '@/components/editor/RichTextEditor';

// This file now acts as a wrapper to maintain backwards compatibility
const RichTextEditor: React.FC<RichTextEditorProps> = (props) => {
  return <EditorComponent {...props} />;
};

export default RichTextEditor;
