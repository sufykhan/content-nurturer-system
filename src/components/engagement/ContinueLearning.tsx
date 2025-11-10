import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Code, PlayCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface LearningItem {
  id: string;
  type: "problem" | "course" | "topic";
  title: string;
  description: string;
  progress: number; // 0-100
  lastAccessedDate: Date;
  url: string;
}

interface ContinueLearningProps {
  items: LearningItem[];
}

export const ContinueLearning = ({ items }: ContinueLearningProps) => {
  const getIcon = (type: string) => {
    switch (type) {
      case "problem":
        return Code;
      case "course":
        return PlayCircle;
      case "topic":
        return BookOpen;
      default:
        return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "problem":
        return "bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400";
      case "course":
        return "bg-purple-100 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400";
      case "topic":
        return "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400";
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400";
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Continue Learning
        </h2>
        <Link to="/profile">
          <Button variant="ghost" className="text-sm">
            View All
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const Icon = getIcon(item.type);
          const typeColor = getTypeColor(item.type);

          return (
            <Card
              key={item.id}
              className="hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${typeColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">
                      {item.type}
                    </span>
                    <h3 className="font-semibold text-gray-900 dark:text-white mt-1 line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                  {item.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                      <span>Progress</span>
                      <span className="font-semibold">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(item.lastAccessedDate).toLocaleDateString()}
                    </span>
                    <Link to={item.url}>
                      <Button
                        size="sm"
                        className="group-hover:bg-blue-600 transition-colors"
                      >
                        Continue
                        <ArrowRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
