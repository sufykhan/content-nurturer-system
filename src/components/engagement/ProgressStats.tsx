import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock, Trophy, TrendingUp } from "lucide-react";

interface ProgressStatsProps {
  problemsSolved: number;
  totalProblems: number;
  timeSpent: number; // in minutes
  rank?: number;
}

export const ProgressStats = ({
  problemsSolved,
  totalProblems,
  timeSpent,
  rank,
}: ProgressStatsProps) => {
  const completionRate = Math.round((problemsSolved / totalProblems) * 100);
  const hoursSpent = Math.floor(timeSpent / 60);
  const minutesSpent = timeSpent % 60;

  const stats = [
    {
      icon: CheckCircle2,
      label: "Problems Solved",
      value: `${problemsSolved}/${totalProblems}`,
      subValue: `${completionRate}% complete`,
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/20",
    },
    {
      icon: Clock,
      label: "Time Invested",
      value: `${hoursSpent}h ${minutesSpent}m`,
      subValue: "Keep it up!",
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950/20",
    },
    {
      icon: Trophy,
      label: "Current Rank",
      value: rank ? `#${rank}` : "Unranked",
      subValue: rank ? "Top performer" : "Solve problems to rank",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50 dark:bg-yellow-950/20",
    },
    {
      icon: TrendingUp,
      label: "Progress",
      value: `${completionRate}%`,
      subValue: "Overall completion",
      color: "text-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-950/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{stat.subValue}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
