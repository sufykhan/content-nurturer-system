import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DiagramViewer } from "@/components/design/DiagramViewer";
import { lldProblems } from "@/data/lldData";
import { ArrowLeft, CheckCircle, Code2, Layers } from "lucide-react";

export default function LLDDetailPage() {
  const { id } = useParams();
  const problem = lldProblems.find((p) => p.id === id);

  if (!problem) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Problem Not Found
          </h1>
          <Link to="/lld">
            <Button>Back to LLD</Button>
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
          <Link to="/lld">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to LLD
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
              <Badge variant="secondary">{problem.classCount} classes</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Diagrams */}
              {(problem.classDiagram || problem.sequence) && (
                <DiagramViewer
                  lld={problem.classDiagram}
                  sequence={problem.sequence}
                  title={problem.title}
                />
              )}

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {problem.requirements.map((req, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-green-600 font-bold">✓</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Implementation Guide */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-blue-600" />
                    Implementation Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Step 1: Identify Core Entities
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Start by identifying the main classes from the requirements.
                      Look for nouns in the problem statement.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Step 2: Define Relationships
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Establish how classes relate to each other (inheritance,
                      composition, aggregation).
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Step 3: Apply Design Patterns
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Use appropriate design patterns to make code flexible and
                      maintainable.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Step 4: Follow SOLID Principles
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Ensure each class has a single responsibility and follows OOP
                      best practices.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Design Patterns */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    Design Patterns
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {problem.patterns.map((pattern) => (
                      <div
                        key={pattern}
                        className="p-2 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800"
                      >
                        <p className="text-sm font-medium text-blue-900 dark:text-blue-300">
                          {pattern}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* SOLID Principles */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">SOLID Principles</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {problem.solidPrinciples.map((principle) => (
                      <div
                        key={principle}
                        className="p-2 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800"
                      >
                        <p className="text-sm font-medium text-purple-900 dark:text-purple-300">
                          {principle}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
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
                    View Code Solution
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
