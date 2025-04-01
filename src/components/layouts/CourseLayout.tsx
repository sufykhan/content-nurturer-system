
import React from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import ModuleSidebar from '@/components/topics/ModuleSidebar';
import LessonContent from '@/components/course/LessonContent';
import { CourseContentProps } from '@/types/course';
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator, BreadcrumbLink } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Edit, Check, X } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';

interface CourseLayoutProps extends CourseContentProps {
  showSidebar?: boolean;
  onCloseSidebar?: () => void;
}

const CourseLayout: React.FC<CourseLayoutProps> = ({
  modules,
  activeModule,
  activeLesson,
  isAdmin,
  isEnrolled,
  onSelectLesson,
  onEditContent,
  onSaveContent,
  onUpdateModule,
  showSidebar = true,
  onCloseSidebar
}) => {
  // Get the raw content directly from modules
  const currentContent = 
    modules[activeModule]?.lessons?.[activeLesson].content || 
    "<p>No content available for this lesson.</p>";

  const isLocked = modules[activeModule]?.isLocked && !isEnrolled;
  const isMarkdownContent = modules[activeModule]?.lessons?.[activeLesson].isMarkdownContent || false;
  
  // Calculate progress as percentage of completed lessons (for demo purposes)
  const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const progress = totalLessons > 0 ? (activeModule * modules[0].lessons.length + activeLesson + 1) / totalLessons * 100 : 0;

  // Module editing state
  const [isEditingModule, setIsEditingModule] = useState(false);
  const [moduleTitle, setModuleTitle] = useState(modules[activeModule]?.title || '');
  const [moduleDescription, setModuleDescription] = useState(modules[activeModule]?.description || '');

  const handleSaveModuleChanges = () => {
    if (onUpdateModule && modules[activeModule]) {
      onUpdateModule(modules[activeModule].id, {
        title: moduleTitle,
        description: moduleDescription
      });
      setIsEditingModule(false);
      toast({
        title: "Module Updated",
        description: "Module details have been updated successfully."
      });
    }
  };

  const handleCancelModuleEdit = () => {
    setModuleTitle(modules[activeModule]?.title || '');
    setModuleDescription(modules[activeModule]?.description || '');
    setIsEditingModule(false);
  };

  return (
    <div className="h-full">
      {showSidebar ? (
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={25} minSize={20} maxSize={30} className="border rounded-lg overflow-hidden">
            <ScrollArea className="h-full">
              <ModuleSidebar 
                modules={modules}
                activeModuleIndex={activeModule}
                activeLessonIndex={activeLesson}
                onSelectLesson={onSelectLesson}
                isAdmin={isAdmin}
                onClose={onCloseSidebar}
                progress={progress}
              />
            </ScrollArea>
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          <ResizablePanel defaultSize={75} className="border rounded-lg">
            <ScrollArea className="h-full">
              <div className="p-4">
                <div className="mb-4 space-y-2">
                  <Breadcrumb className="mb-2">
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">Course</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">{modules[activeModule]?.title || 'Module'}</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink>{modules[activeModule]?.lessons[activeLesson].title || 'Lesson'}</BreadcrumbLink>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                  
                  {isAdmin && (
                    <div className="border p-3 rounded-md bg-muted/30">
                      {isEditingModule ? (
                        <div className="space-y-3">
                          <h3 className="font-semibold">Edit Module</h3>
                          <div>
                            <label className="text-sm font-medium" htmlFor="moduleTitle">Title</label>
                            <Input 
                              id="moduleTitle"
                              value={moduleTitle} 
                              onChange={(e) => setModuleTitle(e.target.value)}
                              className="mb-2"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium" htmlFor="moduleDescription">Description</label>
                            <Textarea 
                              id="moduleDescription"
                              value={moduleDescription} 
                              onChange={(e) => setModuleDescription(e.target.value)}
                              rows={2}
                            />
                          </div>
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" size="sm" onClick={handleCancelModuleEdit}>
                              <X className="h-4 w-4 mr-1" />
                              Cancel
                            </Button>
                            <Button size="sm" onClick={handleSaveModuleChanges}>
                              <Check className="h-4 w-4 mr-1" />
                              Save
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-between items-start">
                          <div>
                            <h2 className="text-xl font-semibold">{modules[activeModule]?.title}</h2>
                            {modules[activeModule]?.description && (
                              <p className="text-sm text-muted-foreground mt-1">{modules[activeModule]?.description}</p>
                            )}
                          </div>
                          <Button variant="outline" size="sm" onClick={() => setIsEditingModule(true)}>
                            <Edit className="h-4 w-4 mr-1" />
                            Edit Module
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                <LessonContent 
                  content={currentContent}
                  isLocked={isLocked}
                  isAdmin={isAdmin}
                  onEditContent={onEditContent}
                  onSaveContent={onSaveContent}
                  isMarkdownContent={isMarkdownContent}
                />
              </div>
            </ScrollArea>
          </ResizablePanel>
        </ResizablePanelGroup>
      ) : (
        <ScrollArea className="h-full border rounded-lg">
          <div className="p-4">
            <Breadcrumb className="mb-4">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Course</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{modules[activeModule]?.title || 'Module'}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink>{modules[activeModule]?.lessons[activeLesson].title || 'Lesson'}</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <LessonContent 
              content={currentContent}
              isLocked={isLocked}
              isAdmin={isAdmin}
              onEditContent={onEditContent}
              onSaveContent={onSaveContent}
              isMarkdownContent={isMarkdownContent}
            />
          </div>
        </ScrollArea>
      )}
    </div>
  );
};

export default CourseLayout;
