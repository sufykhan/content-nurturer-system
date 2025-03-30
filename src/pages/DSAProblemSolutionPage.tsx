
import React from 'react';
import Layout from '@/components/layout/Layout';
import { useParams } from 'react-router-dom';
import DSAProblemSolution from '@/components/dsa/DSAProblemSolution';

const DSAProblemSolutionPage = () => {
  const { id, step } = useParams<{ id: string; step: string }>();
  
  // Ensure step is a number between 1 and 4
  const parsedStep = parseInt(step || '1');
  const validStep = isNaN(parsedStep) ? 1 : Math.min(Math.max(parsedStep, 1), 4);
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <DSAProblemSolution problemId={id || ''} step={validStep} />
      </div>
    </Layout>
  );
};

export default DSAProblemSolutionPage;
