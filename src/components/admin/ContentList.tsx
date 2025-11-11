import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Eye, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

interface Content {
  id: string;
  title: string;
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  status: "published" | "draft";
  views?: number;
}

interface ContentListProps {
  contents: Content[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const ContentList = ({ contents, onEdit, onDelete }: ContentListProps) => {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "dsa": "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
      "system-design": "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
      "lld": "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
      "web-development": "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
      "database": "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
      "tutorial": "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
      "article": "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
    };
    return colors[category] || "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
  };

  if (contents.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400">
            No content yet. Create your first article!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {contents.map((content) => (
        <Card key={content.id} className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {content.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className={getCategoryColor(content.category)}>
                        {content.category}
                      </Badge>
                      {content.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                      <Badge
                        variant={content.status === "published" ? "default" : "secondary"}
                      >
                        {content.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {content.createdAt.toLocaleDateString()}
                  </span>
                  {content.views !== undefined && (
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {content.views} views
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onEdit?.(content.id)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete?.(content.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
