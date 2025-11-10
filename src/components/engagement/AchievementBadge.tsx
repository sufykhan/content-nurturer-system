import { Trophy, Target, Zap, Crown, Star, Award, Flame } from "lucide-react";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: "trophy" | "target" | "zap" | "crown" | "star" | "award" | "flame";
  unlocked: boolean;
  unlockedDate?: Date;
  progress?: number;
  maxProgress?: number;
}

const iconMap = {
  trophy: Trophy,
  target: Target,
  zap: Zap,
  crown: Crown,
  star: Star,
  award: Award,
  flame: Flame,
};

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: "sm" | "md" | "lg";
  showProgress?: boolean;
}

export const AchievementBadge = ({
  achievement,
  size = "md",
  showProgress = true
}: AchievementBadgeProps) => {
  const Icon = iconMap[achievement.icon];

  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-24 h-24",
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 40,
  };

  return (
    <div className="flex flex-col items-center gap-2 group">
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-all duration-300 ${
          achievement.unlocked
            ? "bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg group-hover:scale-110"
            : "bg-gray-300 dark:bg-gray-700 opacity-50"
        }`}
      >
        <Icon
          size={iconSizes[size]}
          className={achievement.unlocked ? "text-white" : "text-gray-500"}
        />
      </div>

      <div className="text-center max-w-[120px]">
        <h4 className={`text-sm font-semibold ${achievement.unlocked ? "text-gray-900 dark:text-white" : "text-gray-500"}`}>
          {achievement.title}
        </h4>
        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
          {achievement.description}
        </p>

        {showProgress && achievement.progress !== undefined && achievement.maxProgress && !achievement.unlocked && (
          <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
            />
          </div>
        )}

        {achievement.unlocked && achievement.unlockedDate && (
          <p className="text-xs text-gray-500 mt-1">
            {new Date(achievement.unlockedDate).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
};
