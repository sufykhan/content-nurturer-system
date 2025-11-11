import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Link as LinkIcon } from "lucide-react";

export const ProblemSubmissionForm = () => {
  const [problemTitle, setProblemTitle] = useState("");
  const [problemUrl, setProblemUrl] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState("");
  const [reason, setReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!problemTitle || !category) {
      toast({
        title: "Missing fields",
        description: "Problem title and category are required",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Submission received!",
        description: "Thank you! We'll review your problem request soon.",
      });

      // Reset form
      setProblemTitle("");
      setProblemUrl("");
      setDifficulty("");
      setCategory("");
      setReason("");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request a Problem Solution</CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Can't find a solution you're looking for? Submit a problem and we'll add it to
          our platform!
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="problem-title">
              Problem Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="problem-title"
              value={problemTitle}
              onChange={(e) => setProblemTitle(e.target.value)}
              placeholder="e.g., Two Sum, Valid Parentheses"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="problem-url">
              LeetCode/Problem URL <span className="text-gray-500">(optional)</span>
            </Label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="problem-url"
                type="url"
                value={problemUrl}
                onChange={(e) => setProblemUrl(e.target.value)}
                placeholder="https://leetcode.com/problems/..."
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger id="difficulty">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">
                Category <span className="text-red-500">*</span>
              </Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="arrays">Arrays</SelectItem>
                  <SelectItem value="strings">Strings</SelectItem>
                  <SelectItem value="linked-lists">Linked Lists</SelectItem>
                  <SelectItem value="trees">Trees</SelectItem>
                  <SelectItem value="graphs">Graphs</SelectItem>
                  <SelectItem value="dynamic-programming">Dynamic Programming</SelectItem>
                  <SelectItem value="backtracking">Backtracking</SelectItem>
                  <SelectItem value="greedy">Greedy</SelectItem>
                  <SelectItem value="sorting">Sorting & Searching</SelectItem>
                  <SelectItem value="system-design">System Design</SelectItem>
                  <SelectItem value="lld">Low-Level Design</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">
              Why do you want this problem? <span className="text-gray-500">(optional)</span>
            </Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Tell us why this problem would be valuable..."
              className="min-h-[100px]"
            />
          </div>

          <div className="flex items-center gap-4">
            <Button type="submit" disabled={isLoading} className="flex-1 md:flex-none">
              <Send className="w-4 h-4 mr-2" />
              {isLoading ? "Submitting..." : "Submit Request"}
            </Button>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Average response time: 2-3 business days
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
