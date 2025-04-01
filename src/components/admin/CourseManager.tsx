
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/use-toast';
import { Plus, GripVertical, Edit, Trash2, Book, FolderPlus, FilePlus2 } from 'lucide-react';

import { ModuleForm } from './ModuleForm';
import { LessonForm } from './LessonForm';
import { Module, Lesson, LessonFormData, ModuleFormData, CourseManagerProps } from '@/types/course';
import { courseService } from '@/lib/api/services/courseService';

export const CourseManager: React.FC<CourseManagerProps> = ({ 
  courseId,
  onModuleCreated,
  onLessonCreated,
  onModuleUpdated,
  onLessonUpdated,
  onModuleDeleted,
  onLessonDeleted
}) => {
  const navigate = useNavigate();
  const [modules, setModules] = useState<Module[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Module dialog state
  const [showModuleDialog, setShowModuleDialog] = useState(false);
  const [currentModule, setCurrentModule] = useState<Module | null>(null);
  
  // Lesson dialog state
  const [showLessonDialog, setShowLessonDialog] = useState(false);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  
  // Delete confirmation dialog state
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteType, setDeleteType] = useState<'module' | 'lesson'>('module');
  const [deleteItemId, setDeleteItemId] = useState<string>('');
  const [deleteParentId, setDeleteParentId] = useState<string>('');

  // Create a new module
  const handleCreateModule = async (data: ModuleFormData) => {
    setIsLoading(true);
    try {
      const response = await courseService.createModule({
        title: data.title,
        isLocked: data.isLocked,
        courseId: parseInt(courseId)
      });
      
      if (response.data) {
        const newModule: Module = {
          id: response.data.id.toString(),
          title: response.data.title,
          description: data.description,
          isLocked: response.data.isLocked,
          lessons: [],
          order: modules.length
        };
        
        if (onModuleCreated) {
          onModuleCreated(newModule);
        }
        
        setModules([...modules, newModule]);
        setShowModuleDialog(false);
        
        toast({
          title: "Module Created",
          description: "The module has been created successfully.",
        });
      }
    } catch (error) {
      console.error('Error creating module:', error);
      toast({
        title: "Error",
        description: "Failed to create the module. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Update an existing module
  const handleUpdateModule = async (data: ModuleFormData) => {
    if (!currentModule) return;
    
    setIsLoading(true);
    try {
      const response = await courseService.updateModule(
        parseInt(courseId), 
        parseInt(currentModule.id), 
        {
          title: data.title,
          isLocked: data.isLocked
        }
      );
      
      if (response.data) {
        const updatedModule = {
          ...currentModule,
          title: data.title,
          description: data.description,
          isLocked: data.isLocked
        };
        
        if (onModuleUpdated) {
          onModuleUpdated(updatedModule);
        }
        
        setModules(modules.map(m => m.id === currentModule.id ? updatedModule : m));
        setShowModuleDialog(false);
        setCurrentModule(null);
        
        toast({
          title: "Module Updated",
          description: "The module has been updated successfully.",
        });
      }
    } catch (error) {
      console.error('Error updating module:', error);
      toast({
        title: "Error",
        description: "Failed to update the module. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Create a new lesson
  const handleCreateLesson = async (data: LessonFormData) => {
    if (!selectedModuleId) return;
    
    setIsLoading(true);
    try {
      const response = await courseService.createLesson({
        title: data.title,
        content: data.content || '',
        contentType: data.isMarkdownContent ? 'markdown' : 'html',
        moduleId: parseInt(selectedModuleId),
        courseId: parseInt(courseId)
      });
      
      if (response.data) {
        const newLesson: Lesson = {
          id: response.data.id.toString(),
          title: response.data.title,
          content: data.content || '',
          isMarkdownContent: data.isMarkdownContent,
          order: modules.find(m => m.id === selectedModuleId)?.lessons.length || 0
        };
        
        if (onLessonCreated) {
          onLessonCreated(selectedModuleId, newLesson);
        }
        
        setModules(modules.map(m => {
          if (m.id === selectedModuleId) {
            return {
              ...m,
              lessons: [...m.lessons, newLesson]
            };
          }
          return m;
        }));
        
        setShowLessonDialog(false);
        setSelectedModuleId(null);
        
        toast({
          title: "Lesson Created",
          description: "The lesson has been created successfully.",
        });
      }
    } catch (error) {
      console.error('Error creating lesson:', error);
      toast({
        title: "Error",
        description: "Failed to create the lesson. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Update an existing lesson
  const handleUpdateLesson = async (data: LessonFormData) => {
    if (!currentLesson || !selectedModuleId) return;
    
    setIsLoading(true);
    try {
      const response = await courseService.updateLesson(
        parseInt(courseId),
        parseInt(selectedModuleId),
        parseInt(currentLesson.id),
        {
          title: data.title,
          content: data.content,
          contentType: data.isMarkdownContent ? 'markdown' : 'html'
        }
      );
      
      if (response.data) {
        const updatedLesson = {
          ...currentLesson,
          title: data.title,
          content: data.content || '',
          isMarkdownContent: data.isMarkdownContent
        };
        
        if (onLessonUpdated) {
          onLessonUpdated(selectedModuleId, updatedLesson);
        }
        
        setModules(modules.map(m => {
          if (m.id === selectedModuleId) {
            return {
              ...m,
              lessons: m.lessons.map(l => l.id === currentLesson.id ? updatedLesson : l)
            };
          }
          return m;
        }));
        
        setShowLessonDialog(false);
        setCurrentLesson(null);
        setSelectedModuleId(null);
        
        toast({
          title: "Lesson Updated",
          description: "The lesson has been updated successfully.",
        });
      }
    } catch (error) {
      console.error('Error updating lesson:', error);
      toast({
        title: "Error",
        description: "Failed to update the lesson. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle module deletion
  const handleDeleteModule = async () => {
    if (!deleteItemId) return;
    
    setIsLoading(true);
    try {
      const response = await courseService.deleteModule(parseInt(courseId), parseInt(deleteItemId));
      
      if (response.data && response.data.success) {
        if (onModuleDeleted) {
          onModuleDeleted(deleteItemId);
        }
        
        setModules(modules.filter(m => m.id !== deleteItemId));
        setShowDeleteDialog(false);
        setDeleteItemId('');
        
        toast({
          title: "Module Deleted",
          description: "The module and all its lessons have been deleted.",
        });
      }
    } catch (error) {
      console.error('Error deleting module:', error);
      toast({
        title: "Error",
        description: "Failed to delete the module. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle lesson deletion
  const handleDeleteLesson = async () => {
    if (!deleteItemId || !deleteParentId) return;
    
    setIsLoading(true);
    try {
      const response = await courseService.deleteLesson(
        parseInt(courseId),
        parseInt(deleteParentId),
        parseInt(deleteItemId)
      );
      
      if (response.data && response.data.success) {
        if (onLessonDeleted) {
          onLessonDeleted(deleteParentId, deleteItemId);
        }
        
        setModules(modules.map(m => {
          if (m.id === deleteParentId) {
            return {
              ...m,
              lessons: m.lessons.filter(l => l.id !== deleteItemId)
            };
          }
          return m;
        }));
        
        setShowDeleteDialog(false);
        setDeleteItemId('');
        setDeleteParentId('');
        
        toast({
          title: "Lesson Deleted",
          description: "The lesson has been deleted successfully.",
        });
      }
    } catch (error) {
      console.error('Error deleting lesson:', error);
      toast({
        title: "Error",
        description: "Failed to delete the lesson. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Reorder modules
  const handleReorderModules = async (moduleIds: string[]) => {
    setIsLoading(true);
    try {
      const response = await courseService.reorderModules(
        parseInt(courseId),
        moduleIds.map(id => parseInt(id))
      );
      
      if (response.data && response.data.success) {
        const reorderedModules = moduleIds.map((id, index) => {
          const module = modules.find(m => m.id === id);
          if (module) {
            return { ...module, order: index };
          }
          return null;
        }).filter(Boolean) as Module[];
        
        setModules(reorderedModules);
        
        toast({
          title: "Modules Reordered",
          description: "The modules have been reordered successfully.",
        });
      }
    } catch (error) {
      console.error('Error reordering modules:', error);
      toast({
        title: "Error",
        description: "Failed to reorder modules. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Reorder lessons
  const handleReorderLessons = async (moduleId: string, lessonIds: string[]) => {
    setIsLoading(true);
    try {
      const response = await courseService.reorderLessons(
        parseInt(courseId),
        parseInt(moduleId),
        lessonIds.map(id => parseInt(id))
      );
      
      if (response.data && response.data.success) {
        setModules(modules.map(m => {
          if (m.id === moduleId) {
            const reorderedLessons = lessonIds.map((id, index) => {
              const lesson = m.lessons.find(l => l.id === id);
              if (lesson) {
                return { ...lesson, order: index };
              }
              return null;
            }).filter(Boolean) as Lesson[];
            
            return { ...m, lessons: reorderedLessons };
          }
          return m;
        }));
        
        toast({
          title: "Lessons Reordered",
          description: "The lessons have been reordered successfully.",
        });
      }
    } catch (error) {
      console.error('Error reordering lessons:', error);
      toast({
        title: "Error",
        description: "Failed to reorder lessons. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Course Content Management</h2>
        <Button onClick={() => setShowModuleDialog(true)}>
          <FolderPlus className="mr-2 h-4 w-4" />
          Add Module
        </Button>
      </div>

      <ScrollArea className="h-[60vh]">
        {modules.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="rounded-full bg-muted p-3 mb-4">
              <Book className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-medium mb-2">No Modules Yet</h3>
            <p className="text-muted-foreground mb-4">
              Start by creating your first module for this course.
            </p>
            <Button onClick={() => setShowModuleDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create First Module
            </Button>
          </div>
        ) : (
          modules.map((module) => (
            <Card key={module.id} className="mb-4 p-0">
              <div className="p-4 bg-muted/40 flex items-center justify-between">
                <div className="flex items-center">
                  <GripVertical className="h-5 w-5 text-muted-foreground mr-2 cursor-move" />
                  <div>
                    <h3 className="font-medium">{module.title}</h3>
                    {module.description && <p className="text-sm text-muted-foreground">{module.description}</p>}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => {
                      setCurrentModule(module);
                      setShowModuleDialog(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                    <span className="sr-only">Edit Module</span>
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => {
                      setDeleteType('module');
                      setDeleteItemId(module.id);
                      setShowDeleteDialog(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                    <span className="sr-only">Delete Module</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedModuleId(module.id);
                      setShowLessonDialog(true);
                    }}
                  >
                    <FilePlus2 className="h-4 w-4 mr-1" />
                    Add Lesson
                  </Button>
                </div>
              </div>
              
              {module.lessons.length > 0 && (
                <ul className="p-2">
                  {module.lessons.map((lesson) => (
                    <li key={lesson.id} className="p-2 hover:bg-muted/40 rounded-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <GripVertical className="h-4 w-4 text-muted-foreground mr-2 cursor-move" />
                          <span className="text-sm">{lesson.title}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => {
                              setCurrentLesson(lesson);
                              setSelectedModuleId(module.id);
                              setShowLessonDialog(true);
                            }}
                          >
                            <Edit className="h-3.5 w-3.5" />
                            <span className="sr-only">Edit Lesson</span>
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => {
                              setDeleteType('lesson');
                              setDeleteItemId(lesson.id);
                              setDeleteParentId(module.id);
                              setShowDeleteDialog(true);
                            }}
                          >
                            <Trash2 className="h-3.5 w-3.5 text-destructive" />
                            <span className="sr-only">Delete Lesson</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-xs"
                            onClick={() => navigate(`/course/${courseId}/${modules.findIndex(m => m.id === module.id)}/${module.lessons.findIndex(l => l.id === lesson.id)}`)}
                          >
                            Preview
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              
              {module.lessons.length === 0 && (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  No lessons in this module yet.
                </div>
              )}
            </Card>
          ))
        )}
      </ScrollArea>
      
      {/* Module Dialog */}
      <Dialog open={showModuleDialog} onOpenChange={setShowModuleDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{currentModule ? "Edit Module" : "Create New Module"}</DialogTitle>
            <DialogDescription>
              {currentModule 
                ? "Update the module details below." 
                : "Add a new module to your course."}
            </DialogDescription>
          </DialogHeader>
          <ModuleForm
            courseId={courseId}
            initialData={currentModule || undefined}
            onSubmit={currentModule ? handleUpdateModule : handleCreateModule}
            onCancel={() => {
              setShowModuleDialog(false);
              setCurrentModule(null);
            }}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>
      
      {/* Lesson Dialog */}
      <Dialog 
        open={showLessonDialog} 
        onOpenChange={(open) => {
          if (!open) {
            setShowLessonDialog(false);
            setCurrentLesson(null);
            setSelectedModuleId(null);
          }
        }}
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>{currentLesson ? "Edit Lesson" : "Create New Lesson"}</DialogTitle>
            <DialogDescription>
              {currentLesson 
                ? "Update the lesson details and content below." 
                : "Add a new lesson to your module."}
            </DialogDescription>
          </DialogHeader>
          <LessonForm
            moduleId={selectedModuleId || ''}
            courseId={courseId}
            initialData={currentLesson || undefined}
            onSubmit={currentLesson ? handleUpdateLesson : handleCreateLesson}
            onCancel={() => {
              setShowLessonDialog(false);
              setCurrentLesson(null);
              setSelectedModuleId(null);
            }}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteType === 'module' 
                ? "This will permanently delete this module and all its lessons."
                : "This will permanently delete this lesson."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteType === 'module' ? handleDeleteModule : handleDeleteLesson}
              disabled={isLoading}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isLoading ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
