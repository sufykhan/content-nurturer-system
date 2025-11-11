import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, ExternalLink, Calendar, User } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

interface Submission {
  id: string;
  problemTitle: string;
  problemUrl?: string;
  difficulty?: string;
  category: string;
  reason?: string;
  submittedBy: string;
  submittedAt: Date;
  status: "pending" | "approved" | "rejected" | "completed";
  votes: number;
}

interface SubmissionManagerProps {
  submissions: Submission[];
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onStatusChange?: (id: string, status: string) => void;
}

export const SubmissionManager = ({
  submissions,
  onApprove,
  onReject,
  onStatusChange,
}: SubmissionManagerProps) => {
  const [filter, setFilter] = useState("all");

  const filteredSubmissions = submissions.filter((sub) => {
    if (filter === "all") return true;
    return sub.status === filter;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
      approved: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
      rejected: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
      completed: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getDifficultyColor = (difficulty?: string) => {
    if (!difficulty) return "bg-gray-100 text-gray-800";
    const colors: Record<string, string> = {
      easy: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
      medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
      hard: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    };
    return colors[difficulty.toLowerCase()] || "bg-gray-100 text-gray-800";
  };

  if (filteredSubmissions.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400">
            No submissions found.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {filteredSubmissions.length} Submission{filteredSubmissions.length !== 1 ? "s" : ""}
        </h3>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Submissions</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredSubmissions.map((submission) => (
        <Card key={submission.id} className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {submission.problemTitle}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={getStatusColor(submission.status)}>
                          {submission.status}
                        </Badge>
                        {submission.difficulty && (
                          <Badge className={getDifficultyColor(submission.difficulty)}>
                            {submission.difficulty}
                          </Badge>
                        )}
                        <Badge variant="outline">{submission.category}</Badge>
                        {submission.votes > 0 && (
                          <Badge variant="secondary">
                            👍 {submission.votes} votes
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {submission.reason && (
                    <p className="text-gray-600 dark:text-gray-400 mb-3 italic">
                      "{submission.reason}"
                    </p>
                  )}

                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {submission.submittedBy}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {submission.submittedAt.toLocaleDateString()}
                    </span>
                    {submission.problemUrl && (
                      <a
                        href={submission.problemUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Problem
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {submission.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => onApprove?.(submission.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onReject?.(submission.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                  {submission.status === "approved" && (
                    <Select
                      value={submission.status}
                      onValueChange={(value) => onStatusChange?.(submission.id, value)}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
