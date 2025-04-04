
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { CourseManager } from '@/components/admin/CourseManager';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Database } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DSAProblemGenerator from '@/components/admin/DSAProblemGenerator';
import { DSAProblem } from '@/types/course';

const CourseManagementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const courseId = id || '1';
  const [activeTab, setActiveTab] = useState("course-content");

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

  const handleProblemGenerated = (problem: DSAProblem) => {
    toast({
      title: "Problem Generated",
      description: `New DSA problem "${problem.title}" has been generated successfully.`,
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
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="course-content">Course Content</TabsTrigger>
            <TabsTrigger value="dsa-problems">DSA Problems</TabsTrigger>
          </TabsList>
          
          <TabsContent value="course-content" className="mt-6">
            <CourseManager 
              courseId={courseId} 
              onModuleCreated={handleModuleCreated}
              onLessonCreated={handleLessonCreated}
            />
          </TabsContent>
          
          <TabsContent value="dsa-problems" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <DSAProblemGenerator onProblemGenerated={handleProblemGenerated} />
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <Database className="mr-2 h-5 w-5" />
                  <h3 className="text-lg font-semibold">Generated Problems</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Problems you generate will be saved to the database and can be used in your courses.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    toast({
                      title: "Generating DSA Problem Set",
                      description: "Starting generation of 15 DSA problems...",
                    });
                  }}
                >
                  Generate Problem Set
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default CourseManagementPage;
