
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

const CourseManagementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const courseId = id || '1';
  const [activeTab, setActiveTab] = useState("course-content");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAIDialog, setShowAIDialog] = useState(false);
  const [generationSettings, setGenerationSettings] = useState({
    count: 5,
    includeVisualization: false,
    complexityLevel: 50,
    apiKey: ''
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

    // This is a client-side implementation that would be simulated here
    // In a real environment, this would be an API call to a server endpoint
    toast({
      title: "Starting Problem Generation",
      description: `Generating ${generationSettings.count} DSA problems with AI...`,
    });

    // Simulate the generation process with a delay
    setTimeout(() => {
      toast({
        title: "Problem Set Generated",
        description: `Successfully generated ${generationSettings.count} DSA problems with AI assistance.`,
      });
      setIsGenerating(false);
    }, 3000);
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
                <div className="space-y-4">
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
                    <p className="text-amber-800 dark:text-amber-300 text-sm">
                      Generating problems... This may take a minute.
                    </p>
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
