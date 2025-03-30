
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiService } from '@/lib/api';
import TopicHeader from './TopicHeader';
import TopicContent from './TopicContent';
import TopicOverview from './TopicOverview';
import TopicResources from './TopicResources';
import EnrollmentCTA from './EnrollmentCTA';
import { topicsData } from '@/data/topicsData';
import { toast } from "@/components/ui/use-toast";

const TopicDetail = () => {
  const { id } = useParams<{ id: string }>();
  const topicId = id || '1';
  
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];

  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const handleSelectLesson = (moduleIndex: number, lessonIndex: number) => {
    if (topic.modules[moduleIndex].isLocked && !isAdmin && !isEnrolled) {
      return;
    }
    
    setActiveModule(moduleIndex);
    setActiveLesson(lessonIndex);
  };

  const handleEnroll = () => {
    apiService.enrollUserInCourse(topicId)
      .then(() => {
        setIsEnrolled(true);
        toast({
          title: "Enrollment Successful",
          description: "You have successfully enrolled in this course.",
        });
      })
      .catch(error => {
        console.error("Enrollment failed:", error);
        toast({
          title: "Enrollment Failed",
          description: "There was an error during enrollment. Please try again.",
          variant: "destructive",
        });
      });
  };

  const handleToggleAdmin = () => {
    setIsAdmin(!isAdmin);
  };

  const handleEditContent = () => {
    alert("Edit functionality would open a rich text editor");
  };
  
  // Get course fee based on topic id
  const getCourseFee = () => {
    const courseFees = {
      '1': 499,
      '2': 999,
      '3': 1499,
      'default': 799
    };
    
    return courseFees[topicId as keyof typeof courseFees] || courseFees.default;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <TopicHeader 
        topic={topic}
        isAdmin={isAdmin}
        activeModule={activeModule}
        activeLesson={activeLesson}
        onToggleAdmin={handleToggleAdmin}
      />

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList>
          <TabsTrigger value="content">Course Content</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>
        
        <TabsContent value="content" className="space-y-4">
          <TopicContent 
            modules={topic.modules}
            activeModule={activeModule}
            activeLesson={activeLesson}
            isAdmin={isAdmin}
            isEnrolled={isEnrolled}
            onSelectLesson={handleSelectLesson}
            onEditContent={handleEditContent}
          />
        </TabsContent>
        
        <TabsContent value="overview">
          <TopicOverview longDescription={topic.longDescription} />
        </TabsContent>
        
        <TabsContent value="resources">
          <TopicResources />
        </TabsContent>
      </Tabs>
      
      {!isEnrolled && (
        <EnrollmentCTA 
          onEnroll={handleEnroll} 
          courseFee={getCourseFee()}
          courseId={topicId}
        />
      )}
    </div>
  );
};

export default TopicDetail;
