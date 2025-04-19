
import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import FeaturedTopics from '@/components/home/FeaturedTopics';
import CtaSection from '@/components/home/CtaSection';
import GoogleOneTap from '@/components/auth/GoogleOneTap';
import WorkflowSteps from '@/components/home/WorkflowSteps';
import CuratedContent from '@/components/home/CuratedContent';
import InitialHook from '@/components/home/InitialHook';
import TestimonialCarousel from '@/components/home/TestimonialCarousel';

const HomePage = () => {
  return (
    <Layout>
      <InitialHook />
      <HeroSection />
      <CuratedContent />
      <WorkflowSteps />
      <TestimonialCarousel />
      <FeaturedTopics />
      <CtaSection />
      <GoogleOneTap />
    </Layout>
  );
};

export default HomePage;
