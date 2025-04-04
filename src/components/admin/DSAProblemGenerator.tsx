
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { generateDSAProblem } from '@/utils/dsaProblemGenerator';
import { DSAProblem } from '@/types/course';
import { toast } from '@/components/ui/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { Info, BookOpen, Code, PenLine } from 'lucide-react';

const PROBLEM_PATTERNS = [
  'Binary Search',
  'Two Pointers',
  'Sliding Window',
  'Depth-First Search',
  'Breadth-First Search',
  'Dynamic Programming',
  'Backtracking',
  'Greedy Algorithms',
  'Divide and Conquer',
  'Graph Algorithms',
  'Union Find',
  'Trie',
  'Heap',
  'Hash Table'
];

type Difficulty = 'Easy' | 'Medium' | 'Hard';

interface DSAProblemGeneratorProps {
  onProblemGenerated?: (problem: DSAProblem) => void;
}

interface FormData {
  title: string;
  difficulty: Difficulty;
  pattern: string;
  description: string;
  examples: string;
  complexityLevel: number;
  includeVisualization: boolean;
  customPattern: string;
}

const DSAProblemGenerator: React.FC<DSAProblemGeneratorProps> = ({ onProblemGenerated }) => {
  const [activeTab, setActiveTab] = useState("basic");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const form = useForm<FormData>({
    defaultValues: {
      title: '',
      difficulty: 'Medium',
      pattern: PROBLEM_PATTERNS[0],
      description: '',
      examples: '',
      complexityLevel: 50,
      includeVisualization: false,
      customPattern: '',
    }
  });
  
  const handleGenerate = (data: FormData) => {
    if (!data.title || !data.description) {
      toast({
        title: "Missing information",
        description: "Please provide at least a title and description.",
        variant: "destructive",
      });
      return;
    }
    
    setIsGenerating(true);
    
    try {
      // Use custom pattern if provided
      const patternToUse = data.customPattern && activeTab === "advanced" 
        ? data.customPattern 
        : data.pattern;
      
      // Generate the problem with advanced options if needed
      const problem = generateDSAProblem(
        data.title,
        data.difficulty,
        patternToUse,
        data.description,
        data.examples,
        {
          complexityLevel: activeTab === "advanced" ? data.complexityLevel / 100 : undefined,
          includeVisualization: activeTab === "advanced" ? data.includeVisualization : false
        }
      );
      
      // Call the callback if provided
      if (onProblemGenerated) {
        onProblemGenerated(problem);
      }
      
      toast({
        title: "Problem generated successfully",
        description: `"${data.title}" has been created with ${problem.solutionSteps.length} solution steps.`,
      });
      
      // Reset the form
      form.reset();
    } catch (error) {
      toast({
        title: "Error generating problem",
        description: String(error),
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Generate DSA Problem</CardTitle>
        <CardDescription>
          Create a new DSA problem with interactive solution steps
        </CardDescription>
      </CardHeader>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="px-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="basic">Basic</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>
      </Tabs>
      
      <CardContent className="space-y-4 pt-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleGenerate)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Problem Title</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., Binary Search in Sorted Array" 
                      {...field} 
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="difficulty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Difficulty</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="pattern"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Algorithm Pattern</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select pattern" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {PROBLEM_PATTERNS.map((p) => (
                          <SelectItem key={p} value={p}>
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Problem Description (HTML)
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="<p>Write a detailed problem description...</p>"
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="examples"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Examples
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Input: nums = [1,3,5,6], target = 5
Output: 2"
                      className="min-h-[80px] font-mono"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            {activeTab === "advanced" && (
              <>
                <FormField
                  control={form.control}
                  name="complexityLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Complexity Level</FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Simple</span>
                            <span>Complex</span>
                          </div>
                          <Slider
                            min={0}
                            max={100}
                            step={10}
                            value={[field.value]}
                            onValueChange={(value) => field.onChange(value[0])}
                          />
                        </div>
                      </FormControl>
                      <FormDescription>
                        Affects the complexity of generated solution steps
                      </FormDescription>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="includeVisualization"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Include Visualization</FormLabel>
                        <FormDescription>
                          Add visual explanations in solution steps
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="customPattern"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <PenLine className="h-4 w-4" />
                        Custom Algorithm Pattern
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe a custom algorithm pattern or approach..."
                          className="min-h-[80px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Leave empty to use the selected pattern from the dropdown
                      </FormDescription>
                    </FormItem>
                  )}
                />
              </>
            )}
            
            <Button 
              type="submit" 
              disabled={isGenerating || !form.getValues().title || !form.getValues().description}
              className="w-full"
            >
              {isGenerating ? "Generating..." : "Generate Problem"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default DSAProblemGenerator;
