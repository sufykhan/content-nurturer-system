import Layout from "@/components/layout/Layout";
import { ProblemSubmissionForm } from "@/components/submissions/ProblemSubmissionForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, MessageSquare, Clock } from "lucide-react";

// Mock data for popular requests
const popularRequests = [
  {
    id: "1",
    title: "Implement LRU Cache",
    category: "Design",
    votes: 47,
    difficulty: "Hard",
  },
  {
    id: "2",
    title: "Design Rate Limiter",
    category: "System Design",
    votes: 35,
    difficulty: "Medium",
  },
  {
    id: "3",
    title: "Median of Two Sorted Arrays",
    category: "Arrays",
    votes: 28,
    difficulty: "Hard",
  },
  {
    id: "4",
    title: "Design Parking Lot System",
    category: "LLD",
    votes: 24,
    difficulty: "Medium",
  },
];

export default function SubmitProblemPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="max-w-4xl mx-auto mb-12 text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Request a Problem Solution
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Help us improve our content! Request problems you'd like to see solved with
              our step-by-step approach.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <ProblemSubmissionForm />

              {/* How it Works */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-full flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        Submit Your Request
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Fill out the form with the problem details and why you think it
                        would be valuable for the community.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-full flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        Community Voting
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Other users can upvote your request. Problems with more votes get
                        prioritized!
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-full flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        We Create the Content
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Our team creates a comprehensive, step-by-step solution with
                        explanations, patterns, and complexity analysis.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-full flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        Get Notified
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        We'll notify you when your requested problem is published!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Stats */}
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-950/30 rounded-lg">
                        <MessageSquare className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          156
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Total Requests
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          89
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Completed
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-950/30 rounded-lg">
                        <Clock className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          2-3 days
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Avg. Response
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Popular Requests */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Most Requested</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {popularRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                          {request.title}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          👍 {request.votes}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {request.category}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            request.difficulty === "Hard"
                              ? "border-red-300 text-red-600"
                              : request.difficulty === "Medium"
                              ? "border-yellow-300 text-yellow-600"
                              : "border-green-300 text-green-600"
                          }`}
                        >
                          {request.difficulty}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
