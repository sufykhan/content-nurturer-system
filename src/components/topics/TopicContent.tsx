
import React from 'react';
import CourseLayout from '@/components/layouts/CourseLayout';
import { CourseContentProps } from '@/types/course';

const TopicContent: React.FC<CourseContentProps> = (props) => {
  return <CourseLayout {...props} />;
};

export default TopicContent;
