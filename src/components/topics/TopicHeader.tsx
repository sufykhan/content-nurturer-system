
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Topic } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen, Star, Users, Pencil, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopicHeaderProps {
  topic: Topic;
  isAdmin?: boolean;
  activeModule?: number;
  activeLesson?: number;
  onToggleAdmin?: () => void;
}

const TopicHeader: React.FC<TopicHeaderProps> = ({ 
  topic,
  isAdmin = false,
  activeModule,
  activeLesson,
  onToggleAdmin
}) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {topic.level && (
              <Badge variant="outline" className="capitalize">
                {topic.level}
              </Badge>
            )}
            {topic.category && (
              <Badge variant="secondary" className="capitalize">
                {topic.category}
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold">{topic.title}</h1>
          <p className="text-muted-foreground max-w-4xl">
            {topic.description}
          </p>
        </div>
        
        {isAdmin && (
          <div className="flex items-start gap-2">
            <Button 
              variant="outline" 
              onClick={onToggleAdmin} 
              className={cn("flex items-center gap-2", isAdmin && "bg-amber-100 dark:bg-amber-900 border-amber-200 dark:border-amber-800")}
            >
              <Pencil className="h-4 w-4" />
              {isAdmin ? "Admin Mode" : "Normal Mode"}
            </Button>
            
            <Link to={`/course-management/${topic.id}`}>
              <Button variant="outline" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Manage Course
              </Button>
            </Link>
          </div>
        )}
      </div>
      
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        {topic.duration && (
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{topic.duration}</span>
          </div>
        )}
        
        {topic.author && (
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>By {topic.author}</span>
          </div>
        )}
        
        {topic.rating && (
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{topic.rating} Rating</span>
          </div>
        )}
        
        {topic.enrollmentCount && (
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{topic.enrollmentCount.toLocaleString()} Enrolled</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicHeader;
