
import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import FeaturedTopics from '@/components/home/FeaturedTopics';
import Features from '@/components/home/Features';
import CtaSection from '@/components/home/CtaSection';
import GoogleOneTap from '@/components/auth/GoogleOneTap';
import ValueProposition from '@/components/home/ValueProposition';
import ProblemSolutionSection from '@/components/home/ProblemSolutionSection';
import ContentShowcase from '@/components/home/ContentShowcase';

const HomePage = () => {
  return (
    <Layout>
      <HeroSection />
      <ValueProposition />
      <ProblemSolutionSection />
      <ContentShowcase />
      <Features />
      <FeaturedTopics />
      <CtaSection />
      <GoogleOneTap />
    </Layout>
  );
};

export default HomePage;
