
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { CourseManager } from '@/components/admin/CourseManager';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Database, Sparkles } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DSAProblemGenerator from '@/components/admin/DSAProblemGenerator';
import { DSAProblem } from '@/types/course';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { generateDSAProblemsWithAI } from '@/utils/generateDSAProblemsData';

const CourseManagementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const courseId = id || '1';
  const [activeTab, setActiveTab] = useState("course-content");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAIDialog, setShowAIDialog] = useState(false);
  const [generatedProblems, setGeneratedProblems] = useState<DSAProblem[]>([]);
  const [generationSettings, setGenerationSettings] = useState({
    count: 5,
    includeVisualization: false,
    complexityLevel: 50,
    apiKey: '',
    pattern: '',
    difficulty: ''
  });

  const handleModuleCreated = () => {
    toast({
      title: "Module Created",
      description: "New module has been created successfully.",
    });
  };

  const handleLessonCreated = () => {
    toast({
      title: "Lesson Created",
      description: "New lesson has been created successfully.",
    });
  };

  const handleProblemGenerated = (problem: DSAProblem) => {
    toast({
      title: "Problem Generated",
      description: `New DSA problem "${problem.title}" has been generated successfully.`,
    });
    // Add to the list of generated problems
    setGeneratedProblems(prev => [...prev, problem]);
  };

  const handleGenerateProblemSet = () => {
    setShowAIDialog(true);
  };

  const handleStartGeneration = async () => {
    if (!generationSettings.apiKey) {
      toast({
        title: "API Key Required",
        description: "Please enter an OpenAI API key to generate problems.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setShowAIDialog(false);

    try {
      toast({
        title: "Starting Problem Generation",
        description: `Generating ${generationSettings.count} DSA problems with AI...`,
      });

      const problems = await generateDSAProblemsWithAI(generationSettings.count, {
        apiKey: generationSettings.apiKey,
        complexityLevel: generationSettings.complexityLevel / 100,
        includeVisualization: generationSettings.includeVisualization,
        pattern: generationSettings.pattern || undefined,
        difficulty: generationSettings.difficulty as 'Easy' | 'Medium' | 'Hard' || undefined
      });

      if (problems.length > 0) {
        setGeneratedProblems(prev => [...prev, ...problems]);
        toast({
          title: "Problem Set Generated",
          description: `Successfully generated ${problems.length} DSA problems with AI assistance.`,
        });
      } else {
        toast({
          title: "Generation Failed",
          description: "Failed to generate problems. Please check the console for errors.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error("Error generating problems:", error);
      toast({
        title: "Generation Error",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSettingsChange = (key: string, value: any) => {
    setGenerationSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="icon" 
            className="mr-2" 
            onClick={() => navigate(`/course/${courseId}`)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">Course Management</h1>
        </div>
        
        <Separator className="mb-6" />
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="course-content">Course Content</TabsTrigger>
            <TabsTrigger value="dsa-problems">DSA Problems</TabsTrigger>
          </TabsList>
          
          <TabsContent value="course-content" className="mt-6">
            <CourseManager 
              courseId={courseId} 
              onModuleCreated={handleModuleCreated}
              onLessonCreated={handleLessonCreated}
            />
          </TabsContent>
          
          <TabsContent value="dsa-problems" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <DSAProblemGenerator onProblemGenerated={handleProblemGenerated} />
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <Database className="mr-2 h-5 w-5" />
                  <h3 className="text-lg font-semibold">Generated Problems</h3>
                </div>
                
                <p className="text-muted-foreground mb-4">
                  Problems you generate will be saved to the database and can be used in your courses.
                </p>
                
                <div className="space-y-4 mb-6">
                  <Button 
                    variant="outline" 
                    onClick={handleGenerateProblemSet}
                    disabled={isGenerating}
                  >
                    Generate Problem Set
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="ml-2"
                    onClick={handleGenerateProblemSet}
                    disabled={isGenerating}
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate with AI
                  </Button>
                </div>
                
                {isGenerating && (
                  <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/30 rounded border border-amber-200 dark:border-amber-800">
                    <div className="flex items-center">
                      <Loader2 className="h-4 w-4 mr-2 animate-spin text-amber-800 dark:text-amber-300" />
                      <p className="text-amber-800 dark:text-amber-300 text-sm">
                        Generating problems... This may take a minute.
                      </p>
                    </div>
                  </div>
                )}
                
                {generatedProblems.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Recently Generated Problems</h4>
                    <div className="max-h-60 overflow-y-auto">
                      {generatedProblems.map((problem, index) => (
                        <div 
                          key={problem.id || index} 
                          className="p-3 mb-2 bg-background rounded-md border"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="font-medium">{problem.title}</h5>
                              <div className="flex items-center mt-1">
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                  problem.difficulty === 'Easy' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                                  problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                                  'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                                }`}>
                                  {problem.difficulty}
                                </span>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => console.log(problem)}>
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        {/* AI Generation Dialog */}
        <Dialog open={showAIDialog} onOpenChange={setShowAIDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate Problems with AI</DialogTitle>
              <DialogDescription>
                Use OpenAI to generate custom DSA problems for your course.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="apiKey">OpenAI API Key</Label>
                <Input 
                  id="apiKey"
                  type="password"
                  placeholder="sk-..."
                  value={generationSettings.apiKey}
                  onChange={(e) => handleSettingsChange('apiKey', e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Your API key is used client-side and not stored on our servers.
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="count">Number of Problems</Label>
                <Input 
                  id="count"
                  type="number"
                  min="1"
                  max="20"
                  value={generationSettings.count.toString()}
                  onChange={(e) => handleSettingsChange('count', parseInt(e.target.value) || 1)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pattern">Algorithm Pattern (Optional)</Label>
                <Select 
                  onValueChange={(value) => handleSettingsChange('pattern', value)}
                  value={generationSettings.pattern}
                >
                  <SelectTrigger id="pattern">
                    <SelectValue placeholder="Select pattern (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any Pattern</SelectItem>
                    <SelectItem value="Binary Search">Binary Search</SelectItem>
                    <SelectItem value="Two Pointers">Two Pointers</SelectItem>
                    <SelectItem value="Sliding Window">Sliding Window</SelectItem>
                    <SelectItem value="Depth-First Search">Depth-First Search</SelectItem>
                    <SelectItem value="Breadth-First Search">Breadth-First Search</SelectItem>
                    <SelectItem value="Dynamic Programming">Dynamic Programming</SelectItem>
                    <SelectItem value="Backtracking">Backtracking</SelectItem>
                    <SelectItem value="Greedy Algorithms">Greedy Algorithms</SelectItem>
                    <SelectItem value="Hash Table">Hash Table</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="difficulty">Difficulty Level (Optional)</Label>
                <Select 
                  onValueChange={(value) => handleSettingsChange('difficulty', value)}
                  value={generationSettings.difficulty}
                >
                  <SelectTrigger id="difficulty">
                    <SelectValue placeholder="Select difficulty (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any Difficulty</SelectItem>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Complexity Level</Label>
                <Slider
                  min={0}
                  max={100}
                  step={10}
                  value={[generationSettings.complexityLevel]}
                  onValueChange={(values) => handleSettingsChange('complexityLevel', values[0])}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Simple</span>
                  <span>Complex</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="includeViz">Include Visualizations</Label>
                <Switch
                  id="includeViz"
                  checked={generationSettings.includeVisualization}
                  onCheckedChange={(checked) => handleSettingsChange('includeVisualization', checked)}
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAIDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleStartGeneration} disabled={!generationSettings.apiKey}>
                Generate Problems
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
};

export default CourseManagementPage;
