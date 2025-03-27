
import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import FeaturedTopics from '@/components/home/FeaturedTopics';
import Features from '@/components/home/Features';
import CtaSection from '@/components/home/CtaSection';

const HomePage = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturedTopics />
      <Features />
      <CtaSection />
    </Layout>
  );
};

export default HomePage;
