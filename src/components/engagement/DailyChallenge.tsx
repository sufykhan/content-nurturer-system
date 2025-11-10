import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface DailyChallengeProps {
  problemId: string;
  problemTitle: string;
  difficulty: "Easy" | "Medium" | "Hard";
  points: number;
  timeLimit?: number; // in minutes
  completed?: boolean;
}

export const DailyChallenge = ({
  problemId,
  problemTitle,
  difficulty,
  points,
  timeLimit = 30,
  completed = false,
}: DailyChallengeProps) => {
  const difficultyColors = {
    Easy: "text-green-600 bg-green-100 dark:bg-green-950/30",
    Medium: "text-yellow-600 bg-yellow-100 dark:bg-yellow-950/30",
    Hard: "text-red-600 bg-red-100 dark:bg-red-950/30",
  };

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 border-purple-200 dark:border-purple-800 hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-500 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                Daily Challenge
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          {completed && (
            <div className="bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Trophy className="w-4 h-4" />
              Completed
            </div>
          )}
        </div>

        <div className="space-y-3">
          <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
            {problemTitle}
          </h4>

          <div className="flex items-center gap-3 flex-wrap">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${difficultyColors[difficulty]}`}
            >
              {difficulty}
            </span>
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <Trophy className="w-4 h-4" />
              <span className="font-semibold">{points} points</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>{timeLimit} min</span>
            </div>
          </div>

          {!completed && (
            <div className="pt-3">
              <Link to={`/problems/${problemId}`}>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group">
                  Start Challenge
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          )}

          {completed && (
            <div className="pt-3">
              <Link to={`/problems/${problemId}`}>
                <Button variant="outline" className="w-full group">
                  View Solution
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-800">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Complete daily challenges to build your streak and earn bonus points!
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
