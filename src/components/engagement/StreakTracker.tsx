import { Flame, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StreakTrackerProps {
  currentStreak: number;
  longestStreak: number;
  lastVisitDate?: Date;
}

export const StreakTracker = ({
  currentStreak,
  longestStreak,
  lastVisitDate
}: StreakTrackerProps) => {
  const streakDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      date,
      active: i >= 7 - currentStreak,
    };
  });

  return (
    <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-950/20 dark:to-yellow-950/20 border-orange-200 dark:border-orange-800">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-orange-500 rounded-full">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {currentStreak} Day Streak!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Best: {longestStreak} days
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-1 justify-between">
          {streakDays.map((day, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  day.active
                    ? "bg-orange-500 text-white scale-110"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-400"
                }`}
              >
                {day.date.getDate()}
              </div>
              <span className="text-xs text-gray-500">
                {day.date.toLocaleDateString("en-US", { weekday: "short" })[0]}
              </span>
            </div>
          ))}
        </div>

        {lastVisitDate && (
          <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Last visit: {new Date(lastVisitDate).toLocaleDateString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
