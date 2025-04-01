
import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { CourseManager } from '@/components/admin/CourseManager';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

const CourseManagementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const courseId = id || '1';

  const handleModuleCreated = () => {
    toast({
      title: "Module Created",
      description: "New module has been created successfully.",
    });
  };

  const handleLessonCreated = () => {
    toast({
      title: "Lesson Created",
      description: "New lesson has been created successfully.",
    });
  };

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="icon" 
            className="mr-2" 
            onClick={() => navigate(`/course/${courseId}`)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">Course Management</h1>
        </div>
        
        <Separator className="mb-6" />
        
        <div className="grid grid-cols-1 gap-6">
          <CourseManager 
            courseId={courseId} 
            onModuleCreated={handleModuleCreated}
            onLessonCreated={handleLessonCreated}
          />
        </div>
      </div>
    </Layout>
  );
};

export default CourseManagementPage;
