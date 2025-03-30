
import React from 'react';
import Layout from '@/components/layout/Layout';
import { useParams } from 'react-router-dom';
import DSAProblemSolution from '@/components/dsa/DSAProblemSolution';

const DSAProblemSolutionPage = () => {
  const { id, step } = useParams<{ id: string; step: string }>();
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <DSAProblemSolution problemId={id || ''} step={parseInt(step || '1')} />
      </div>
    </Layout>
  );
};

export default DSAProblemSolutionPage;
