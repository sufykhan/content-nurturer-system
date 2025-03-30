import { useState, useCallback } from 'react';
import { toast } from "@/components/ui/use-toast";
import { marked } from 'marked';
import { Module, Lesson } from '@/types/course';

interface UseContentManagementProps {
  modules: Module[];
  isAdmin: boolean;
  isEnrolled: boolean;
  onSaveContent?: (moduleId: string, lessonId: string, content: string) => Promise<void>;
}

export const useContentManagement = ({
  modules,
  isAdmin,
  isEnrolled,
  onSaveContent
}: UseContentManagementProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentContent, setCurrentContent] = useState('');
  const [isMarkdownMode, setIsMarkdownMode] = useState(false);

  const handleEditContent = useCallback(() => {
    if (!isAdmin) return;
    setIsEditing(true);
  }, [isAdmin]);

  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
    setCurrentContent('');
  }, []);

  const handleSaveContent = useCallback(async (newContent: string) => {
    try {
      if (!isAdmin) return;

      let finalContent = newContent;
      if (isMarkdownMode) {
        finalContent = marked.parse(newContent) as string;
      }

      if (onSaveContent) {
        await onSaveContent(modules[0].id, modules[0].lessons[0].id, finalContent);
      }

      setCurrentContent(finalContent);
      setIsEditing(false);
      
      toast({
        title: "Content Saved",
        description: "The lesson content has been saved successfully.",
      });
    } catch (error) {
      console.error("Error saving content:", error);
      toast({
        title: "Error",
        description: "Failed to save the lesson content. Please try again.",
        variant: "destructive",
      });
    }
  }, [isAdmin, isMarkdownMode, modules, onSaveContent]);

  const toggleMarkdownMode = useCallback(() => {
    setIsMarkdownMode(prev => !prev);
    toast({
      title: `Switched to ${isMarkdownMode ? 'HTML' : 'Markdown'} Mode`,
      description: `You are now editing in ${isMarkdownMode ? 'HTML' : 'Markdown'} format.`,
    });
  }, [isMarkdownMode]);

  return {
    isEditing,
    currentContent,
    isMarkdownMode,
    handleEditContent,
    handleCancelEdit,
    handleSaveContent,
    toggleMarkdownMode,
    setCurrentContent
  };
}; 