import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";
import { ContentList } from "@/components/admin/ContentList";
import { SubmissionManager } from "@/components/admin/SubmissionManager";
import { Plus, FileText, Users, MessageSquare, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data - in production, this would come from your backend
const mockContents = [
  {
    id: "1",
    title: "Understanding Binary Search Trees",
    category: "dsa",
    tags: ["trees", "binary-search", "advanced"],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
    status: "published" as const,
    views: 1234,
  },
  {
    id: "2",
    title: "Designing a URL Shortener",
    category: "system-design",
    tags: ["scalability", "databases", "caching"],
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
    status: "published" as const,
    views: 2456,
  },
  {
    id: "3",
    title: "Low-Level Design: Parking Lot System",
    category: "lld",
    tags: ["oop", "design-patterns", "solid"],
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-25"),
    status: "draft" as const,
    views: 0,
  },
];

const mockSubmissions = [
  {
    id: "1",
    problemTitle: "Implement LRU Cache",
    problemUrl: "https://leetcode.com/problems/lru-cache/",
    difficulty: "Hard",
    category: "Design",
    reason: "This is a classic problem that combines data structures",
    submittedBy: "john_doe",
    submittedAt: new Date("2024-01-28"),
    status: "pending" as const,
    votes: 12,
  },
  {
    id: "2",
    problemTitle: "Design Distributed Lock",
    category: "System Design",
    submittedBy: "jane_smith",
    submittedAt: new Date("2024-01-27"),
    status: "approved" as const,
    votes: 8,
  },
  {
    id: "3",
    problemTitle: "Design Chess Game",
    problemUrl: "https://leetcode.com/discuss/interview-question/object-oriented-design/124660/Design-a-Chess-Game",
    difficulty: "Hard",
    category: "LLD",
    reason: "Great for understanding OOP principles",
    submittedBy: "mike_wilson",
    submittedAt: new Date("2024-01-26"),
    status: "completed" as const,
    votes: 15,
  },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isCreating, setIsCreating] = useState(false);
  const [contents, setContents] = useState(mockContents);
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const { toast } = useToast();

  const handleSaveContent = async (data: {
    title: string;
    content: string;
    category: string;
    tags: string[];
  }) => {
    // In production, this would be an API call
    console.log("Saving content:", data);

    const newContent = {
      id: String(contents.length + 1),
      title: data.title,
      category: data.category,
      tags: data.tags,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: "published" as const,
      views: 0,
    };

    setContents([newContent, ...contents]);
    setIsCreating(false);

    toast({
      title: "Content published!",
      description: `"${data.title}" has been published successfully`,
    });
  };

  const handleEdit = (id: string) => {
    toast({
      title: "Edit content",
      description: `Editing content ID: ${id}`,
    });
  };

  const handleDelete = (id: string) => {
    setContents(contents.filter((c) => c.id !== id));
    toast({
      title: "Content deleted",
      description: "The content has been removed",
    });
  };

  const handleApprove = (id: string) => {
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, status: "approved" as const } : sub
      )
    );
    toast({
      title: "Submission approved",
      description: "The problem request has been approved",
    });
  };

  const handleReject = (id: string) => {
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, status: "rejected" as const } : sub
      )
    );
    toast({
      title: "Submission rejected",
      description: "The problem request has been rejected",
      variant: "destructive",
    });
  };

  const handleStatusChange = (id: string, status: string) => {
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, status: status as any } : sub
      )
    );
    toast({
      title: "Status updated",
      description: `Submission status changed to ${status}`,
    });
  };

  const stats = [
    {
      title: "Total Articles",
      value: contents.length,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-950/30",
    },
    {
      title: "Total Views",
      value: contents.reduce((sum, c) => sum + (c.views || 0), 0).toLocaleString(),
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-950/30",
    },
    {
      title: "Published",
      value: contents.filter((c) => c.status === "published").length,
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-950/30",
    },
    {
      title: "Drafts",
      value: contents.filter((c) => c.status === "draft").length,
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-950/30",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your content and monitor platform activity
              </p>
            </div>
            {!isCreating && activeTab === "content" && (
              <Button onClick={() => setIsCreating(true)} size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Create New Content
              </Button>
            )}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full md:w-auto grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="submissions">Submissions</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                            <Icon className={`w-6 h-6 ${stat.color}`} />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {stat.title}
                            </p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                              {stat.value}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">
                          New article published
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          "Understanding Binary Search Trees" - 2 hours ago
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <Users className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">
                          New user registrations
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          15 new users joined today
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-purple-600" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">
                          New problem submission
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          User requested: "Implement LRU Cache"
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Content Tab */}
            <TabsContent value="content" className="mt-6">
              {isCreating ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Create New Content
                    </h2>
                    <Button variant="outline" onClick={() => setIsCreating(false)}>
                      Cancel
                    </Button>
                  </div>
                  <MarkdownEditor onSave={handleSaveContent} />
                </div>
              ) : (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    All Content
                  </h2>
                  <ContentList
                    contents={contents}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </div>
              )}
            </TabsContent>

            {/* Submissions Tab */}
            <TabsContent value="submissions" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      User Problem Submissions
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Review and manage user-requested problems
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {submissions.filter((s) => s.status === "pending").length}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Pending Review
                      </p>
                    </div>
                  </div>
                </div>
                <SubmissionManager
                  submissions={submissions}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onStatusChange={handleStatusChange}
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}
