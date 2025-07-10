
"use client";

import { useState, useEffect, FormEvent } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from 'next/link';
import { HomeIcon, Lightbulb, CheckCircle, XCircle, ArrowRight, Puzzle, RefreshCw, Undo2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';

interface SentenceChallenge {
  id: string;
  kichwaCorrect: string; // La frase correcta en Kichwa
  words: string[]; // Las palabras individuales
  shuffledWords: string[]; // Palabras desordenadas para mostrar
  hint: string; // Una pista o traducción al español
}

const sentenceChallenges: SentenceChallenge[] = [
  // Greetings (Lección 1)
  { id: 'greetings1', kichwaCorrect: 'Alli puncha', words: ['Alli', 'puncha'], shuffledWords: [], hint: 'Buen día.' },
  { id: 'greetings2', kichwaCorrect: 'Alli chishi', words: ['Alli', 'chishi'], shuffledWords: [], hint: 'Buenas tardes.' },
  { id: 'greetings3', kichwaCorrect: 'Alli tuta', words: ['Alli', 'tuta'], shuffledWords: [], hint: 'Buenas noches.' },
  // Numbers (Lección 2)
  { id: 'numbers1', kichwaCorrect: 'Shuk wawa', words: ['Shuk', 'wawa'], shuffledWords: [], hint: 'Un niño/a.' },
  { id: 'numbers2', kichwaCorrect: 'Ishkay llama', words: ['Ishkay', 'llama'], shuffledWords: [], hint: 'Dos llamas.' },
  { id: 'numbers3', kichwaCorrect: 'Kimsa wasi', words: ['Kimsa', 'wasi'], shuffledWords: [], hint: 'Tres casas.' },
  // Animals (Lección 3)
  { id: 'animals1', kichwaCorrect: 'Llama purin', words: ['Llama', 'purin'], shuffledWords: [], hint: 'La llama camina.' },
  { id: 'animals2', kichwaCorrect: 'Alpaka mikun', words: ['Alpaka', 'mikun'], shuffledWords: [], hint: 'La alpaca come.' },
  { id: 'animals3', kichwaCorrect: 'Kuntur munan', words: ['Kuntur', 'munan'], shuffledWords: [], hint: 'El cóndor quiere.' },
  // Family (Lección 4)
  { id: 'family1', kichwaCorrect: 'Ñuka yaya', words: ['Ñuka', 'yaya'], shuffledWords: [], hint: 'Mi papá.' },
  { id: 'family2', kichwaCorrect: 'Kampa mama', words: ['Kampa', 'mama'], shuffledWords: [], hint: 'Tu mamá.' },
  { id: 'family3', kichwaCorrect: 'Paypa wawa', words: ['Paypa', 'wawa'], shuffledWords: [], hint: 'Su niño/a.' },
  // Culture (Lección 5)
  { id: 'culture1', kichwaCorrect: 'Ayllu llaktan', words: ['Ayllu', 'llaktan'], shuffledWords: [], hint: 'La comunidad/pueblo.' },
  { id: 'culture2', kichwaCorrect: 'Minga ruray', words: ['Minga', 'ruray'], shuffledWords: [], hint: 'Hacer trabajo comunitario.' },
  { id: 'culture3', kichwaCorrect: 'Tinkuy wasi', words: ['Tinkuy', 'wasi'], shuffledWords: [], hint: 'Casa de encuentro.' },
];


// Función para desordenar un array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

sentenceChallenges.forEach(challenge => {
  challenge.shuffledWords = shuffleArray([...challenge.words]);
});


function getRandomChallenge(currentChallengeId?: string): SentenceChallenge {
  let availableChallenges = sentenceChallenges;
  if (currentChallengeId) {
    availableChallenges = sentenceChallenges.filter(c => c.id !== currentChallengeId);
  }
  if (availableChallenges.length === 0) return sentenceChallenges[0]; // Fallback
  return availableChallenges[Math.floor(Math.random() * availableChallenges.length)];
}

export default function SentenceOrderPage() {
  const [currentChallenge, setCurrentChallenge] = useState<SentenceChallenge | null>(null);
  const [userSelectedWords, setUserSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect' | 'info'; message: string } | null>(null);
  const [showNextButton, setShowNextButton] = useState(false);
  const { toast } = useToast();

  const initializeChallenge = (challenge: SentenceChallenge) => {
    setCurrentChallenge(challenge);
    setUserSelectedWords([]);
    // Asegurarse de que shuffledWords se regenere cada vez para variedad
    setAvailableWords(shuffleArray([...challenge.words]));
    setFeedback({type: 'info', message: '¡Ordena las palabras para formar la frase correcta!'});
    setShowNextButton(false);
  }

  useEffect(() => {
    initializeChallenge(getRandomChallenge());
  }, []);

  const handleWordButtonClick = (word: string, index: number) => {
    if (showNextButton && feedback?.type === 'correct') return;

    setUserSelectedWords(prev => [...prev, word]);
    setAvailableWords(prev => prev.filter((_, i) => i !== index));
    if(feedback && feedback.type === 'incorrect') {
        setFeedback(null); // Clear incorrect feedback on new input
    }
  };

  const handleUndoLastWord = () => {
    if (userSelectedWords.length === 0 || (showNextButton && feedback?.type === 'correct')) return;
    const lastWord = userSelectedWords[userSelectedWords.length - 1];
    setUserSelectedWords(prev => prev.slice(0, -1));
    setAvailableWords(prev => shuffleArray([...prev, lastWord])); // Add back and reshuffle or just add
     if(feedback && feedback.type === 'incorrect') {
        setFeedback(null);
    }
  };
  
  const handleClearSelection = () => {
    if (!currentChallenge || (showNextButton && feedback?.type === 'correct')) return;
    setUserSelectedWords([]);
    setAvailableWords(shuffleArray([...currentChallenge.words]));
    setFeedback({type: 'info', message: '¡Ordena las palabras para formar la frase correcta!'});
  };

  const handleSubmit = () => {
    if (!currentChallenge || userSelectedWords.length === 0) {
      setFeedback({type: 'incorrect', message: 'Por favor, selecciona algunas palabras para formar la frase.'});
      return;
    }

    const userAnswer = userSelectedWords.join(' ');
    if (userAnswer.toLowerCase() === currentChallenge.kichwaCorrect.toLowerCase()) {
      setFeedback({type: 'correct', message: '¡Muy bien! ¡Frase correcta!'});
      setShowNextButton(true);
      toast({
        title: "¡Correcto!",
        description: `"${currentChallenge.kichwaCorrect}" es la frase.`,
        className: "bg-green-500 text-white",
      });
    } else {
      setFeedback({type: 'incorrect', message: `No es correcto. La frase era "${currentChallenge.kichwaCorrect}". ¡Inténtalo de nuevo o pasa a la siguiente!`});
      setShowNextButton(true); 
      toast({
        title: "Respuesta Incorrecta",
        description: `La frase correcta era: ${currentChallenge.kichwaCorrect}`,
        variant: "destructive",
      });
    }
  };

  const handleNextChallenge = () => {
    if (currentChallenge) {
        initializeChallenge(getRandomChallenge(currentChallenge.id));
    }
  };

  if (!currentChallenge) {
    return (
      <>
        <SiteHeader />
        <main className="flex-1 container mx-auto px-4 py-8 flex items-center justify-center">
          <p>Cargando juego...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-start mb-6">
          <Button asChild variant="outline" className="text-lg p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <Link href="/games" className="flex items-center gap-2">
              <HomeIcon className="h-5 w-5" /> Volver a Juegos
            </Link>
          </Button>
        </div>

        <div className="text-center mb-8">
          <Puzzle className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">Ordenar la Frase</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Haz clic en las palabras en el orden correcto para formar una frase en Kichwa.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto shadow-xl rounded-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-center text-accent">
              Frase a Ordenar
            </CardTitle>
            <CardDescription className="text-center text-md pt-2 flex items-center justify-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" /> Pista (Traducción): {currentChallenge.hint}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 border-dashed border-2 border-primary rounded-lg min-h-[60px] text-center text-xl font-semibold bg-primary/10">
              {userSelectedWords.length > 0 ? userSelectedWords.join(' ') : <span className="text-muted-foreground italic">Tu frase aparecerá aquí...</span>}
            </div>
            
            <div className="text-center space-x-2 space-y-2">
                <p className="text-sm text-muted-foreground mb-2">Palabras disponibles:</p>
              {availableWords.map((word, index) => (
                <Button 
                  key={`${word}-${index}`} 
                  onClick={() => handleWordButtonClick(word, index)}
                  variant="outline"
                  className={cn("text-lg p-3", (showNextButton && feedback?.type === 'correct') ? "opacity-50 cursor-not-allowed" : "")}
                  disabled={showNextButton && feedback?.type === 'correct'}
                >
                  {word}
                </Button>
              ))}
              {availableWords.length === 0 && userSelectedWords.length > 0 && !(showNextButton && feedback?.type === 'correct') && (
                <p className="text-muted-foreground italic">¡Todas las palabras usadas! ¿Lista tu frase?</p>
              )}
            </div>

            <div className="flex justify-center space-x-3 mt-4">
              <Button onClick={handleUndoLastWord} variant="outline" disabled={userSelectedWords.length === 0 || (showNextButton && feedback?.type === 'correct')}>
                <Undo2 className="mr-2 h-4 w-4" /> Deshacer
              </Button>
              <Button onClick={handleClearSelection} variant="outline" disabled={userSelectedWords.length === 0 || (showNextButton && feedback?.type === 'correct')}>
                <RefreshCw className="mr-2 h-4 w-4" /> Limpiar
              </Button>
            </div>
            
            {!showNextButton ? (
              <Button onClick={handleSubmit} className="w-full text-lg p-4 rounded-lg bg-primary hover:bg-primary/90 mt-4">
                Verificar Frase
              </Button>
            ) : (
              <Button onClick={handleNextChallenge} className="w-full text-lg p-4 rounded-lg bg-accent hover:bg-accent/90 mt-4">
                Siguiente Frase <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            )}
          </CardContent>
          {feedback && (
            <CardFooter>
              <Alert variant={feedback.type === 'correct' ? 'default' : feedback.type === 'incorrect' ? 'destructive' : 'default'} className={`w-full ${feedback.type === 'correct' ? 'bg-green-100 dark:bg-green-900/30 border-green-500' : feedback.type === 'incorrect' ? '' : 'bg-blue-100 dark:bg-blue-900/30 border-blue-500'}`}>
                {feedback.type === 'correct' && <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />}
                {feedback.type === 'incorrect' && <XCircle className="h-5 w-5" />}
                {feedback.type === 'info' && <Lightbulb className="h-5 w-5 text-blue-600 dark:text-blue-400" />}
                <AlertTitle className={feedback.type === 'correct' ? 'text-green-700 dark:text-green-300' : feedback.type === 'incorrect' ? '' : 'text-blue-700 dark:text-blue-300'}>
                  {feedback.type === 'correct' ? '¡Correcto!' : feedback.type === 'incorrect' ? 'Intenta de Nuevo' : 'Información'}
                </AlertTitle>
                <AlertDescription className={feedback.type === 'correct' ? 'text-green-700 dark:text-green-400' : feedback.type === 'incorrect' ? '' : 'text-blue-700 dark:text-blue-400'}>
                  {feedback.message}
                </AlertDescription>
              </Alert>
            </CardFooter>
          )}
        </Card>
      </main>
    </>
  );
}
