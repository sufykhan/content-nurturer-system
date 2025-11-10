import { ProgressStats } from "@/components/engagement/ProgressStats";
import { StreakTracker } from "@/components/engagement/StreakTracker";
import { AchievementBadge, Achievement } from "@/components/engagement/AchievementBadge";
import { ContinueLearning } from "@/components/engagement/ContinueLearning";
import { SocialShare } from "@/components/engagement/SocialShare";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp } from "lucide-react";

// Mock data - in a real app, this would come from your backend
const mockAchievements: Achievement[] = [
  {
    id: "1",
    title: "First Steps",
    description: "Solved your first problem",
    icon: "star",
    unlocked: true,
    unlockedDate: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "Week Warrior",
    description: "Maintained a 7-day streak",
    icon: "flame",
    unlocked: true,
    unlockedDate: new Date("2024-01-20"),
  },
  {
    id: "3",
    title: "Problem Solver",
    description: "Solved 10 problems",
    icon: "trophy",
    unlocked: true,
    unlockedDate: new Date("2024-01-25"),
  },
  {
    id: "4",
    title: "Speed Demon",
    description: "Solved a problem in under 5 minutes",
    icon: "zap",
    unlocked: false,
    progress: 3,
    maxProgress: 5,
  },
  {
    id: "5",
    title: "Master",
    description: "Solved 50 problems",
    icon: "crown",
    unlocked: false,
    progress: 23,
    maxProgress: 50,
  },
  {
    id: "6",
    title: "Perfect Score",
    description: "Got 100% on a hard problem",
    icon: "award",
    unlocked: false,
    progress: 0,
    maxProgress: 1,
  },
];

const mockLearningItems = [
  {
    id: "1",
    type: "problem" as const,
    title: "Two Sum",
    description: "Find two numbers that add up to a target",
    progress: 75,
    lastAccessedDate: new Date("2024-01-28"),
    url: "/problems/1",
  },
  {
    id: "2",
    type: "course" as const,
    title: "Advanced Data Structures",
    description: "Master trees, graphs, and heaps",
    progress: 45,
    lastAccessedDate: new Date("2024-01-27"),
    url: "/topics/2",
  },
  {
    id: "3",
    type: "topic" as const,
    title: "Dynamic Programming",
    description: "Learn to solve complex optimization problems",
    progress: 30,
    lastAccessedDate: new Date("2024-01-26"),
    url: "/topics/3",
  },
];

export default function ProgressDashboard() {
  const unlockedCount = mockAchievements.filter((a) => a.unlocked).length;
  const totalPoints = mockAchievements.filter((a) => a.unlocked).length * 100;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Your Progress
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track your learning journey and achievements
            </p>
          </div>
          <SocialShare
            title="Check out my progress!"
            description={`I've solved 23 DSA problems and earned ${unlockedCount} achievements!`}
          />
        </div>

        {/* Stats Overview */}
        <ProgressStats
          problemsSolved={23}
          totalProblems={100}
          timeSpent={1245} // minutes
          rank={142}
        />

        {/* Streak Tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <StreakTracker
              currentStreak={5}
              longestStreak={12}
              lastVisitDate={new Date()}
            />
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Activity Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <p className="text-3xl font-bold text-blue-600">23</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Problems</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="text-3xl font-bold text-green-600">5</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Day Streak</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                    <p className="text-3xl font-bold text-purple-600">{totalPoints}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Points</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <p className="text-3xl font-bold text-orange-600">{unlockedCount}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Badges</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs for Achievements and Continue Learning */}
        <Tabs defaultValue="achievements" className="w-full">
          <TabsList className="grid w-full md:w-auto grid-cols-2">
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="continue">Continue Learning</TabsTrigger>
          </TabsList>

          <TabsContent value="achievements" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  Achievements ({unlockedCount}/{mockAchievements.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {mockAchievements.map((achievement) => (
                    <AchievementBadge
                      key={achievement.id}
                      achievement={achievement}
                      size="md"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="continue" className="mt-6">
            <ContinueLearning items={mockLearningItems} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
