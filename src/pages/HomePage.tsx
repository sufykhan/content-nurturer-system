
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
import { DailyChallenge } from '@/components/engagement/DailyChallenge';
import { NewsletterSignup } from '@/components/engagement/NewsletterSignup';
import { ContinueLearning } from '@/components/engagement/ContinueLearning';

// Mock data for demo - in production, this would come from your backend
const mockContinueLearningItems = [
  {
    id: "1",
    type: "problem" as const,
    title: "Two Sum",
    description: "Find two numbers that add up to a target value",
    progress: 75,
    lastAccessedDate: new Date(),
    url: "/problems/1",
  },
  {
    id: "2",
    type: "course" as const,
    title: "Advanced Data Structures",
    description: "Master trees, graphs, and heaps",
    progress: 45,
    lastAccessedDate: new Date(Date.now() - 86400000),
    url: "/topics/2",
  },
];

const HomePage = () => {
  return (
    <Layout>
      <InitialHook />
      <HeroSection />

      {/* Daily Challenge Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DailyChallenge
                problemId="1"
                problemTitle="Longest Substring Without Repeating Characters"
                difficulty="Medium"
                points={150}
                timeLimit={30}
                completed={false}
              />
            </div>
            <div className="lg:col-span-1 flex items-center justify-center">
              <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md w-full">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  23
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Problems Solved</p>
                <a href="/progress" className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                  View Your Progress →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Learning Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <ContinueLearning items={mockContinueLearningItems} />
        </div>
      </section>

      <CuratedContent />
      <WorkflowSteps />
      <TestimonialCarousel />
      <FeaturedTopics />

      {/* Newsletter Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <NewsletterSignup />
        </div>
      </section>

      <CtaSection />
      <GoogleOneTap />
    </Layout>
  );
};

export default HomePage;
