
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users } from 'lucide-react';

interface TopicCardProps {
  id: number;
  title: string;
  description: string;
  category: string;
  students: number;
  duration: string;
  image: string;
}

const TopicCard = ({ id, title, description, category, students, duration, image }: TopicCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className="h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
        />
      </div>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
            {category}
          </Badge>
        </div>
        <CardTitle className="mt-2 line-clamp-2">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">{description}</p>
      </CardContent>
      <CardFooter className="flex justify-between pt-2 text-sm text-muted-foreground border-t">
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          <span>{students} students</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{duration}</span>
        </div>
      </CardFooter>
      <Link 
        to={`/topics/${id}`} 
        className="absolute inset-0 z-10" 
        aria-label={`View ${title}`}
      />
    </Card>
  );
};

export default TopicCard;
