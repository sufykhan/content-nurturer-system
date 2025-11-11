import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { lldProblems, designPatterns, solidPrinciples } from "@/data/lldData";
import { Code, Layers, Box, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function LLDPage() {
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
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">
                Low-Level Design (LLD)
              </h1>
              <p className="text-xl mb-8 text-purple-100">
                Master object-oriented design, design patterns, and SOLID principles.
                Learn to write clean, maintainable, and extensible code.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Button size="lg" variant="secondary">
                  Start Learning
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white/10"
                >
                  Browse Problems
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="problems" className="space-y-8">
            <TabsList className="grid w-full md:w-auto grid-cols-3">
              <TabsTrigger value="problems">LLD Problems</TabsTrigger>
              <TabsTrigger value="patterns">Design Patterns</TabsTrigger>
              <TabsTrigger value="solid">SOLID Principles</TabsTrigger>
            </TabsList>

            {/* Problems Tab */}
            <TabsContent value="problems" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Low-Level Design Problems
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Practice designing real-world systems with object-oriented principles
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {lldProblems.map((problem) => (
                  <Card
                    key={problem.id}
                    className="hover:shadow-xl transition-shadow group"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2 group-hover:text-purple-600 transition-colors">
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
                        <Badge variant="secondary">
                          {problem.classCount} classes
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Requirements:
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
                          {problem.requirements.length > 3 && (
                            <li className="text-sm text-gray-500 italic">
                              +{problem.requirements.length - 3} more...
                            </li>
                          )}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          Design Patterns Used:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {problem.patterns.map((pattern) => (
                            <Badge key={pattern} variant="outline" className="text-xs">
                              {pattern}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          SOLID Principles:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {problem.solidPrinciples.map((principle) => (
                            <Badge
                              key={principle}
                              variant="secondary"
                              className="text-xs"
                            >
                              {principle}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Link to={`/lld/${problem.id}`}>
                        <Button className="w-full group-hover:bg-purple-600 transition-colors">
                          View Solution
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Design Patterns Tab */}
            <TabsContent value="patterns" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Design Patterns
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Learn proven solutions to common software design problems
                </p>
              </div>

              {/* Creational Patterns */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Code className="w-6 h-6 text-blue-600" />
                  Creational Patterns
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Patterns for object creation mechanisms
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {designPatterns.creational.map((pattern) => (
                    <Card key={pattern.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{pattern.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {pattern.description}
                        </p>
                        <div>
                          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                            Use Case:
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {pattern.useCase}
                          </p>
                        </div>
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded font-mono text-xs">
                          {pattern.example}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Structural Patterns */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Layers className="w-6 h-6 text-green-600" />
                  Structural Patterns
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Patterns for composing objects and classes
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {designPatterns.structural.map((pattern) => (
                    <Card key={pattern.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{pattern.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {pattern.description}
                        </p>
                        <div>
                          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                            Use Case:
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {pattern.useCase}
                          </p>
                        </div>
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded font-mono text-xs">
                          {pattern.example}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Behavioral Patterns */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Box className="w-6 h-6 text-purple-600" />
                  Behavioral Patterns
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Patterns for communication between objects
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {designPatterns.behavioral.map((pattern) => (
                    <Card key={pattern.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{pattern.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {pattern.description}
                        </p>
                        <div>
                          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                            Use Case:
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {pattern.useCase}
                          </p>
                        </div>
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded font-mono text-xs">
                          {pattern.example}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* SOLID Principles Tab */}
            <TabsContent value="solid" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  SOLID Principles
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Five fundamental principles for writing maintainable object-oriented code
                </p>
              </div>

              <div className="space-y-6">
                {solidPrinciples.map((principle, index) => (
                  <Card key={principle.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg flex items-center justify-center text-xl font-bold">
                          {principle.id.toUpperCase()[0]}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-2xl mb-2">
                            {principle.name}
                          </CardTitle>
                          <p className="text-gray-600 dark:text-gray-400">
                            {principle.description}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                          <p className="text-sm font-semibold text-red-800 dark:text-red-300 mb-2">
                            ❌ Violation
                          </p>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            {principle.violation}
                          </p>
                        </div>
                        <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                          <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
                            ✅ Correct
                          </p>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            {principle.correct}
                          </p>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
                          💡 Example
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {principle.example}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* CTA Section */}
          <Card className="mt-12 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Master Low-Level Design
              </h2>
              <p className="text-xl mb-8 text-purple-100">
                Write clean, maintainable code that scales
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
