
import React from 'react';
import Layout from '@/components/layout/Layout';
import TopicList from '@/components/topics/TopicList';

const TopicsPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Educational Topics</h1>
          <p className="text-muted-foreground mb-8">
            Browse our comprehensive collection of educational content across various domains
          </p>
          <TopicList />
        </div>
      </div>
    </Layout>
  );
};

export default TopicsPage;
