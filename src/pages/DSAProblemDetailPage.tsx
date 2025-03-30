
import React from 'react';
import Layout from '@/components/layout/Layout';
import { useParams } from 'react-router-dom';
import DSAProblemDetail from '@/components/dsa/DSAProblemDetail';

const DSAProblemDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <DSAProblemDetail problemId={id || ''} />
      </div>
    </Layout>
  );
};

export default DSAProblemDetailPage;
