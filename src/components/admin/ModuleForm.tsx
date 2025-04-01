
import React from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/components/ui/use-toast';
import { Module, ModuleFormData } from '@/types/course';

const formSchema = z.object({
  title: z.string().min(3, {
    message: 'Title must be at least 3 characters.',
  }),
  description: z.string().optional(),
  isLocked: z.boolean().default(true),
});

interface ModuleFormProps {
  courseId: string;
  initialData?: Partial<Module>;
  onSubmit: (data: ModuleFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ModuleForm({ courseId, initialData, onSubmit, onCancel, isLoading = false }: ModuleFormProps) {
  const form = useForm<ModuleFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      isLocked: initialData?.isLocked !== undefined ? initialData.isLocked : true,
    },
  });

  const handleSubmit = async (data: ModuleFormData) => {
    try {
      await onSubmit(data);
      toast({
        title: initialData?.id ? "Module Updated" : "Module Created",
        description: `Module has been successfully ${initialData?.id ? "updated" : "created"}.`,
      });
    } catch (error) {
      console.error('Error submitting module:', error);
      toast({
        title: "Error",
        description: `Failed to ${initialData?.id ? "update" : "create"} module.`,
        variant: "destructive",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Module Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter module title" {...field} />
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
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Brief description of the module (optional)" 
                  className="min-h-[100px]" 
                  {...field} 
                  value={field.value || ''}
                />
              </FormControl>
              <FormDescription>
                A short description of what students will learn in this module.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="isLocked"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Locked Content</FormLabel>
                <FormDescription>
                  Require enrollment to access this module.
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
        
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel} type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : initialData?.id ? "Update Module" : "Create Module"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
