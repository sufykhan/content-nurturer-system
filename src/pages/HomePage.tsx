
import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import FeaturedTopics from '@/components/home/FeaturedTopics';
import CtaSection from '@/components/home/CtaSection';
import GoogleOneTap from '@/components/auth/GoogleOneTap';
import ProblemSolutionSection from '@/components/home/ProblemSolutionSection';
import ContentShowcase from '@/components/home/ContentShowcase';
import CompetitorComparison from '@/components/home/CompetitorComparison';

const HomePage = () => {
  return (
    <Layout>
      <div className="relative overflow-hidden">
        <HeroSection />
        <CompetitorComparison />
        <ProblemSolutionSection />
        <ContentShowcase />
        <FeaturedTopics />
        <CtaSection />
        <GoogleOneTap />
      </div>
    </Layout>
  );
};

export default HomePage;
