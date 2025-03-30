
import React from 'react';
import { Button } from '@/components/ui/button';
import { Users, Clock, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type TopicHeaderProps = {
  topic: {
    id: string;
    title: string;
    image?: string;
    enrollmentCount?: number;
    duration?: string;
  };
  isAdmin: boolean;
  activeModule: number;
  activeLesson: number;
  onToggleAdmin: () => void;
};

const TopicHeader = ({ 
  topic, 
  isAdmin, 
  activeModule, 
  activeLesson, 
  onToggleAdmin 
}: TopicHeaderProps) => {
  const navigate = useNavigate();
  
  const handleFullscreenCourse = () => {
    navigate(`/course/${topic.id}/${activeModule}/${activeLesson}`);
  };

  return (
    <div className="mb-6">
      <div className="rounded-lg overflow-hidden mb-6">
        <img 
          src={topic.image} 
          alt={topic.title}
          className="w-full h-64 sm:h-80 object-cover"
        />
      </div>
      
      <h1 className="text-3xl font-bold mb-4">{topic.title}</h1>
      
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-1 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{topic.enrollmentCount} students</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{topic.duration}</span>
        </div>
        {/* <div className="flex items-center gap-1 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Last updated: {topic.lastUpdated}</span>
        </div> */}
      </div>

      <div className="mb-4 flex gap-2">
        <Button variant="outline" onClick={onToggleAdmin}>
          {isAdmin ? "Switch to User View" : "Switch to Admin View"}
        </Button>
        <Button variant="default" onClick={handleFullscreenCourse}>
          View Full Screen Course
        </Button>
      </div>
    </div>
  );
};

export default TopicHeader;
