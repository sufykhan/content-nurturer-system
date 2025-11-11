import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { systemDesignProblems, systemDesignConcepts } from "@/data/systemDesignData";
import {
  TrendingUp,
  Shield,
  CheckCircle,
  Zap,
  Clock,
  Building,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SystemDesignPage() {
  const iconMap: Record<string, any> = {
    "trending-up": TrendingUp,
    shield: Shield,
    "check-circle": CheckCircle,
    zap: Zap,
  };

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
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">System Design Mastery</h1>
              <p className="text-xl mb-8 text-blue-100">
                Learn to design scalable, reliable, and efficient distributed systems.
                Master the art of architecting real-world applications used by millions.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Button size="lg" variant="secondary">
                  Start Learning
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Browse Problems
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="problems" className="space-y-8">
            <TabsList className="grid w-full md:w-auto grid-cols-2">
              <TabsTrigger value="problems">Design Problems</TabsTrigger>
              <TabsTrigger value="concepts">Core Concepts</TabsTrigger>
            </TabsList>

            {/* Problems Tab */}
            <TabsContent value="problems" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Popular System Design Problems
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Practice with real-world system design problems asked in top tech companies
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {systemDesignProblems.map((problem) => (
                  <Card
                    key={problem.id}
                    className="hover:shadow-xl transition-shadow group"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2 group-hover:text-blue-600 transition-colors">
                            {problem.title}
                          </CardTitle>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {problem.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={getDifficultyColor(problem.difficulty)}>
                          {problem.difficulty}
                        </Badge>
                        <Badge variant="outline">{problem.category}</Badge>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {problem.estimatedTime}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Key Requirements:
                        </p>
                        <ul className="space-y-1">
                          {problem.requirements.slice(0, 3).map((req, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                            >
                              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          Asked by:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {problem.companies.slice(0, 4).map((company) => (
                            <Badge key={company} variant="outline" className="text-xs">
                              {company}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Link to={`/system-design/${problem.id}`}>
                        <Button className="w-full group-hover:bg-blue-600 transition-colors">
                          View Solution
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Concepts Tab */}
            <TabsContent value="concepts" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  System Design Fundamentals
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Master the core concepts and building blocks of distributed systems
                </p>
              </div>

              {/* Fundamentals */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Core Principles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {systemDesignConcepts.fundamentals.map((concept) => {
                    const Icon = iconMap[concept.icon];
                    return (
                      <Card key={concept.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-950/30 rounded-lg">
                              <Icon className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                {concept.title}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {concept.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Components */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Key Components
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {systemDesignConcepts.components.map((component) => (
                    <Card key={component.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Building className="w-5 h-5 text-purple-600" />
                          {component.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {component.description}
                        </p>
                        {component.algorithms && (
                          <div>
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Algorithms:
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {component.algorithms.map((algo) => (
                                <Badge key={algo} variant="secondary">
                                  {algo}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {component.examples && (
                          <div>
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Examples:
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {component.examples.map((example) => (
                                <Badge key={example} variant="outline">
                                  {example}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {component.types && (
                          <div>
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Types:
                            </p>
                            <ul className="space-y-1">
                              {component.types.map((type, idx) => (
                                <li
                                  key={idx}
                                  className="text-sm text-gray-600 dark:text-gray-400"
                                >
                                  • {type}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* CTA Section */}
          <Card className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Master System Design?
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Join thousands of engineers who have landed their dream jobs
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link to="/submit-problem">
                  <Button size="lg" variant="secondary">
                    Request a Problem
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white/10"
                >
                  View All Problems
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
