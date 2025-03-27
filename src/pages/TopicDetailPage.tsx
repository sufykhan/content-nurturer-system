
import React from 'react';
import Layout from '@/components/layout/Layout';
import TopicDetail from '@/components/topics/TopicDetail';

const TopicDetailPage = () => {
  return (
    <Layout>
      <div className="flex flex-col w-full">
        <TopicDetail />
      </div>
    </Layout>
  );
};

export default TopicDetailPage;
