import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DiagramViewer } from "@/components/design/DiagramViewer";
import { systemDesignProblems } from "@/data/systemDesignData";
import { ArrowLeft, Building, CheckCircle, Clock, TrendingUp } from "lucide-react";

export default function SystemDesignDetailPage() {
  const { id } = useParams();
  const problem = systemDesignProblems.find((p) => p.id === id);

  if (!problem) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Problem Not Found
          </h1>
          <Link to="/system-design">
            <Button>Back to System Design</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      Easy: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
      Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
      Hard: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    };
    return colors[difficulty] || "bg-gray-100 text-gray-800";
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <Link to="/system-design">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to System Design
            </Button>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {problem.title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              {problem.description}
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Badge className={getDifficultyColor(problem.difficulty)}>
                {problem.difficulty}
              </Badge>
              <Badge variant="outline">{problem.category}</Badge>
              <Badge variant="secondary" className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {problem.estimatedTime}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Diagrams */}
              {(problem.hld || problem.sequence) && (
                <DiagramViewer
                  hld={problem.hld}
                  sequence={problem.sequence}
                  title={problem.title}
                />
              )}

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Functional Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {problem.requirements.map((req, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-blue-600 font-bold">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Constraints */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                    System Constraints & Scale
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {problem.constraints.map((constraint, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-orange-600 font-bold">•</span>
                        {constraint}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Key Components */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="w-5 h-5 text-purple-600" />
                    Key Components
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {problem.components.map((component, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800"
                      >
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {component}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Companies */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Asked By</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {problem.companies.map((company) => (
                      <Badge key={company} variant="secondary">
                        {company}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {problem.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
                <CardHeader>
                  <CardTitle className="text-lg">Study Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link to="/submit-problem">
                    <Button variant="outline" className="w-full">
                      Request More Examples
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full">
                    Download PDF
                  </Button>
                  <Button variant="outline" className="w-full">
                    Practice Interview
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
