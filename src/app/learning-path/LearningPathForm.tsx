"use client";

import { useState, type FormEvent } from 'react';
import { generatePersonalizedLearningPath, type PersonalizedLearningPathInput, type PersonalizedLearningPathOutput } from '@/ai/flows/generate-personalized-learning-path';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Sparkles, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export function LearningPathForm() {
  const [studentId, setStudentId] = useState('');
  const [testScores, setTestScores] = useState('{\n  "Lesson 1: Greetings": 75,\n  "Lesson 2: Numbers": 60,\n  "Lesson 3: Animals": 85\n}');
  const [engagementLevels, setEngagementLevels] = useState('{\n  "Lesson 1: Greetings": 0.8,\n  "Lesson 2: Numbers": 0.5,\n  "Lesson 3: Animals": 0.9\n}');
  const [learningGoals, setLearningGoals] = useState('Improve conversational Kichwa,\nLearn about Andean animals');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [learningPath, setLearningPath] = useState<PersonalizedLearningPathOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setLearningPath(null);

    let parsedTestScores: Record<string, number>;
    let parsedEngagementLevels: Record<string, number>;

    try {
      parsedTestScores = JSON.parse(testScores);
      parsedEngagementLevels = JSON.parse(engagementLevels);
    } catch (e) {
      setError("Invalid JSON format for Test Scores or Engagement Levels. Please check the examples and try again.");
      setIsLoading(false);
      toast({
        title: "Input Error",
        description: "Please check the format of your scores and engagement levels.",
        variant: "destructive",
      });
      return;
    }

    const goalsArray = learningGoals.trim() ? learningGoals.split(',').map(goal => goal.trim()).filter(goal => goal.length > 0) : undefined;

    const input: PersonalizedLearningPathInput = {
      studentId,
      testScores: parsedTestScores,
      engagementLevels: parsedEngagementLevels,
      learningGoals: goalsArray,
    };

    try {
      const result = await generatePersonalizedLearningPath(input);
      setLearningPath(result);
      toast({
        title: "Learning Path Generated!",
        description: "Kunturín has prepared a special path for you.",
        variant: "default",
        className: "bg-green-500 text-white", // Custom toast for success
      });
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to generate learning path: ${errorMessage}`);
      toast({
        title: "Error Generating Path",
        description: "Something went wrong. Kunturín is looking into it!",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-xl rounded-xl">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-primary flex items-center">
              <Sparkles className="h-8 w-8 mr-3 text-primary" /> Create Your Personalized Learning Path
            </CardTitle>
            <CardDescription className="text-md">
              Tell Kunturín about your progress, and get a custom plan to master Kichwa!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="studentId" className="text-lg font-medium">Student Name / ID</Label>
              <Input 
                id="studentId" 
                value={studentId} 
                onChange={(e) => setStudentId(e.target.value)} 
                placeholder="E.g., Inti, Pacha_01" 
                required 
                className="mt-1 text-base p-3 rounded-lg"
              />
            </div>
            <div>
              <Label htmlFor="testScores" className="text-lg font-medium">Test Scores (JSON format)</Label>
              <Textarea 
                id="testScores" 
                value={testScores} 
                onChange={(e) => setTestScores(e.target.value)} 
                rows={5}
                placeholder='Example: {"Lesson 1: Greetings": 80, "Lesson 2: Numbers": 65}' 
                required 
                className="mt-1 font-code text-sm p-3 rounded-lg"
              />
              <p className="text-xs text-muted-foreground mt-1">Enter lesson names and scores (0-100). Example: {`{"Greetings": 90, "Animals": 75}`}</p>
            </div>
            <div>
              <Label htmlFor="engagementLevels" className="text-lg font-medium">Engagement Levels (JSON format)</Label>
              <Textarea 
                id="engagementLevels" 
                value={engagementLevels} 
                onChange={(e) => setEngagementLevels(e.target.value)} 
                rows={5}
                placeholder='Example: {"Lesson 1: Greetings": 0.9, "Lesson 2: Numbers": 0.7}' 
                required 
                className="mt-1 font-code text-sm p-3 rounded-lg"
              />
              <p className="text-xs text-muted-foreground mt-1">Enter lesson names and engagement (0.0-1.0). Example: {`{"Greetings": 0.8, "Animals": 0.6}`}</p>
            </div>
            <div>
              <Label htmlFor="learningGoals" className="text-lg font-medium">Learning Goals (optional, comma-separated)</Label>
              <Input 
                id="learningGoals" 
                value={learningGoals} 
                onChange={(e) => setLearningGoals(e.target.value)} 
                placeholder="E.g., Understand basic conversations, Learn about nature" 
                className="mt-1 text-base p-3 rounded-lg"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full text-lg p-6 rounded-lg bg-primary hover:bg-primary/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" /> Generate My Path!
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {error && (
        <Alert variant="destructive" className="shadow-md rounded-lg">
          <AlertTriangle className="h-5 w-5" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {learningPath && (
        <Card className="shadow-xl rounded-xl bg-green-50 dark:bg-green-900/30 border-green-500">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-green-700 dark:text-green-400 flex items-center">
              <CheckCircle className="h-8 w-8 mr-3" /> Your Personalized Path is Ready!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg">
            <div>
              <h3 className="font-semibold text-xl text-green-600 dark:text-green-300 mb-2 flex items-center"><Lightbulb className="h-6 w-6 mr-2 text-yellow-500" />Next Lessons to Focus On:</h3>
              <ul className="list-disc list-inside space-y-1 pl-4 text-foreground/90">
                {learningPath.nextLessons.map((lesson, index) => <li key={index}>{lesson}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-xl text-green-600 dark:text-green-300 mb-2 flex items-center"><Lightbulb className="h-6 w-6 mr-2 text-yellow-500" />Areas for Improvement:</h3>
              <ul className="list-disc list-inside space-y-1 pl-4 text-foreground/90">
                {learningPath.focusAreas.map((area, index) => <li key={index}>{area}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-xl text-green-600 dark:text-green-300 mb-2 flex items-center"><Lightbulb className="h-6 w-6 mr-2 text-yellow-500" />Suggested Activities:</h3>
              <ul className="list-disc list-inside space-y-1 pl-4 text-foreground/90">
                {learningPath.suggestedActivities.map((activity, index) => <li key={index}>{activity}</li>)}
              </ul>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-sm text-green-600 dark:text-green-400">Kunturín wishes you happy learning! Keep up the great work!</p>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
