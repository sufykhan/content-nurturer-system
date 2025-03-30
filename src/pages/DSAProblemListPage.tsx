
import React from 'react';
import Layout from '@/components/layout/Layout';
import DSAProblemList from '@/components/dsa/DSAProblemList';

const DSAProblemListPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <DSAProblemList />
      </div>
    </Layout>
  );
};

export default DSAProblemListPage;
