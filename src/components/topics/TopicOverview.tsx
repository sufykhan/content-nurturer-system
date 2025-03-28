
import React from 'react';

type TopicOverviewProps = {
  longDescription: string;
};

const TopicOverview = ({ longDescription }: TopicOverviewProps) => {
  return (
    <div className="prose max-w-none">
      <div dangerouslySetInnerHTML={{ __html: 
        longDescription
          .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-6 mb-4">$1</h1>')
          .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-5 mb-3">$1</h2>')
          .replace(/^- (.*$)/gm, '<li class="ml-6">$1</li>')
          .replace(/^\n+/gm, '</ul><ul>')
      }} />
    </div>
  );
};

export default TopicOverview;
