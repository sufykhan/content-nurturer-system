
import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/components/ui/use-toast';
import RichTextEditor from '@/components/editor/RichTextEditor';
import { Lesson, LessonFormData } from '@/types/course';

const formSchema = z.object({
  title: z.string().min(3, {
    message: 'Title must be at least 3 characters.',
  }),
  isMarkdownContent: z.boolean().default(false),
});

interface LessonFormProps {
  moduleId: string;
  courseId: string;
  initialData?: Partial<Lesson>;
  onSubmit: (data: LessonFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function LessonForm({ moduleId, courseId, initialData, onSubmit, onCancel, isLoading = false }: LessonFormProps) {
  const [content, setContent] = useState<string>(initialData?.content || '');
  const [activeTab, setActiveTab] = useState<string>("basic-info");

  const form = useForm<LessonFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || '',
      isMarkdownContent: initialData?.isMarkdownContent || false,
    },
  });

  const handleSubmit = async (data: LessonFormData) => {
    try {
      const fullData = {
        ...data,
        content
      };
      
      await onSubmit(fullData);
      toast({
        title: initialData?.id ? "Lesson Updated" : "Lesson Created",
        description: `Lesson has been successfully ${initialData?.id ? "updated" : "created"}.`,
      });
    } catch (error) {
      console.error('Error submitting lesson:', error);
      toast({
        title: "Error",
        description: `Failed to ${initialData?.id ? "update" : "create"} lesson.`,
        variant: "destructive",
      });
    }
  };

  const handleContentSave = (newContent: string) => {
    setContent(newContent);
    toast({
      title: "Content Saved",
      description: "Your content has been saved in the form. Submit to save permanently.",
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="basic-info">Basic Information</TabsTrigger>
            <TabsTrigger value="content">Lesson Content</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic-info" className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lesson Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter lesson title" {...field} />
                  </FormControl>
                  <FormDescription>
                    This title will be displayed to students.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="isMarkdownContent"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Markdown Format</FormLabel>
                    <FormDescription>
                      Use Markdown instead of HTML for this lesson's content.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </TabsContent>
          
          <TabsContent value="content" className="min-h-[400px]">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Lesson Content</h3>
              <p className="text-sm text-muted-foreground">
                Create the content for this lesson using the editor below.
              </p>
            </div>
            
            <div className="border rounded-md">
              <RichTextEditor 
                initialContent={content} 
                onSave={handleContentSave} 
                onCancel={() => {}} 
                isMarkdownMode={form.getValues().isMarkdownContent}
              />
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={onCancel} type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : initialData?.id ? "Update Lesson" : "Create Lesson"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
