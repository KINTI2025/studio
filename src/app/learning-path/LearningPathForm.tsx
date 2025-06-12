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
  const [testScores, setTestScores] = useState('{\n  "Lección 1: Saludos": 75,\n  "Lección 2: Números": 60,\n  "Lección 3: Animales": 85\n}');
  const [engagementLevels, setEngagementLevels] = useState('{\n  "Lección 1: Saludos": 0.8,\n  "Lección 2: Números": 0.5,\n  "Lección 3: Animales": 0.9\n}');
  const [learningGoals, setLearningGoals] = useState('Mejorar Kichwa conversacional,\nAprender sobre animales andinos');
  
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
      setError("Formato JSON inválido para Puntajes de Pruebas o Niveles de Participación. Por favor, revisa los ejemplos e inténtalo de nuevo.");
      setIsLoading(false);
      toast({
        title: "Error de Entrada",
        description: "Por favor, revisa el formato de tus puntajes y niveles de participación.",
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
        title: "¡Ruta de Aprendizaje Generada!",
        description: "Kunturín ha preparado una ruta especial para ti.",
        variant: "default",
        className: "bg-green-500 text-white", 
      });
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "Ocurrió un error desconocido.";
      setError(`Error al generar la ruta de aprendizaje: ${errorMessage}`);
      toast({
        title: "Error al Generar la Ruta",
        description: "Algo salió mal. ¡Kunturín lo está revisando!",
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
              <Sparkles className="h-8 w-8 mr-3 text-primary" /> Crea Tu Ruta de Aprendizaje Personalizada
            </CardTitle>
            <CardDescription className="text-md">
              ¡Cuéntale a Kunturín sobre tu progreso y obtén un plan personalizado para dominar el Kichwa!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="studentId" className="text-lg font-medium">Nombre / ID del Estudiante</Label>
              <Input 
                id="studentId" 
                value={studentId} 
                onChange={(e) => setStudentId(e.target.value)} 
                placeholder="Ej: Inti, Pacha_01" 
                required 
                className="mt-1 text-base p-3 rounded-lg"
              />
            </div>
            <div>
              <Label htmlFor="testScores" className="text-lg font-medium">Puntajes de Pruebas (formato JSON)</Label>
              <Textarea 
                id="testScores" 
                value={testScores} 
                onChange={(e) => setTestScores(e.target.value)} 
                rows={5}
                placeholder='Ejemplo: {"Lección 1: Saludos": 80, "Lección 2: Números": 65}' 
                required 
                className="mt-1 font-code text-sm p-3 rounded-lg"
              />
              <p className="text-xs text-muted-foreground mt-1">Ingresa nombres de lecciones y puntajes (0-100). Ejemplo: {`{"Saludos": 90, "Animales": 75}`}</p>
            </div>
            <div>
              <Label htmlFor="engagementLevels" className="text-lg font-medium">Niveles de Participación (formato JSON)</Label>
              <Textarea 
                id="engagementLevels" 
                value={engagementLevels} 
                onChange={(e) => setEngagementLevels(e.target.value)} 
                rows={5}
                placeholder='Ejemplo: {"Lección 1: Saludos": 0.9, "Lección 2: Números": 0.7}' 
                required 
                className="mt-1 font-code text-sm p-3 rounded-lg"
              />
              <p className="text-xs text-muted-foreground mt-1">Ingresa nombres de lecciones y participación (0.0-1.0). Ejemplo: {`{"Saludos": 0.8, "Animales": 0.6}`}</p>
            </div>
            <div>
              <Label htmlFor="learningGoals" className="text-lg font-medium">Metas de Aprendizaje (opcional, separado por comas)</Label>
              <Input 
                id="learningGoals" 
                value={learningGoals} 
                onChange={(e) => setLearningGoals(e.target.value)} 
                placeholder="Ej: Entender conversaciones básicas, Aprender sobre la naturaleza" 
                className="mt-1 text-base p-3 rounded-lg"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full text-lg p-6 rounded-lg bg-primary hover:bg-primary/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generando...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" /> ¡Generar Mi Ruta!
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
              <CheckCircle className="h-8 w-8 mr-3" /> ¡Tu Ruta Personalizada está Lista!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg">
            <div>
              <h3 className="font-semibold text-xl text-green-600 dark:text-green-300 mb-2 flex items-center"><Lightbulb className="h-6 w-6 mr-2 text-yellow-500" />Próximas Lecciones en las que Enfocarse:</h3>
              <ul className="list-disc list-inside space-y-1 pl-4 text-foreground/90">
                {learningPath.nextLessons.map((lesson, index) => <li key={index}>{lesson}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-xl text-green-600 dark:text-green-300 mb-2 flex items-center"><Lightbulb className="h-6 w-6 mr-2 text-yellow-500" />Áreas de Mejora:</h3>
              <ul className="list-disc list-inside space-y-1 pl-4 text-foreground/90">
                {learningPath.focusAreas.map((area, index) => <li key={index}>{area}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-xl text-green-600 dark:text-green-300 mb-2 flex items-center"><Lightbulb className="h-6 w-6 mr-2 text-yellow-500" />Actividades Sugeridas:</h3>
              <ul className="list-disc list-inside space-y-1 pl-4 text-foreground/90">
                {learningPath.suggestedActivities.map((activity, index) => <li key={index}>{activity}</li>)}
              </ul>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-sm text-green-600 dark:text-green-400">¡Kunturín te desea un feliz aprendizaje! ¡Sigue con el gran trabajo!</p>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
