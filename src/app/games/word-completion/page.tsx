
"use client";

import { useState, useEffect, FormEvent } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from 'next/link';
import { HomeIcon, Lightbulb, CheckCircle, XCircle, ArrowRight, Edit3 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface WordChallenge {
  id: string;
  kichwa: string; // La palabra completa en Kichwa
  incomplete: string; // La palabra con guiones bajos
  hint: string; // Una pista
}

const wordChallenges: WordChallenge[] = [
  // Greetings (Lección 1)
  { id: 'greetings1', kichwa: 'Alli puncha', incomplete: 'A_l_ p_n_h_', hint: 'Un saludo para la mañana.' },
  { id: 'greetings2', kichwa: 'Alli chishi', incomplete: 'A_l_ c_i_h_', hint: 'Un saludo para la tarde.' },
  { id: 'greetings3', kichwa: 'Alli tuta', incomplete: 'A_l_ t_t_', hint: 'Un saludo para la noche.' },
  // Numbers (Lección 2)
  { id: 'numbers1', kichwa: 'Shuk', incomplete: 'S_u_', hint: 'El número uno.' },
  { id: 'numbers2', kichwa: 'Ishkay', incomplete: 'I_h_a_', hint: 'El número dos.' },
  { id: 'numbers3', kichwa: 'Kimsa', incomplete: 'K_m_a', hint: 'El número tres.' },
  // Animals (Lección 3)
  { id: 'animals1', kichwa: 'Llama', incomplete: 'L_a_a', hint: 'Un camélido andino de carga.' },
  { id: 'animals2', kichwa: 'Alpaka', incomplete: 'A_p_k_', hint: 'Un camélido andino conocido por su lana.' },
  { id: 'animals3', kichwa: 'Kuntur', incomplete: 'K_n_u_', hint: 'El ave voladora más grande del mundo.' },
  // Family (Lección 4)
  { id: 'family1', kichwa: 'Yaya', incomplete: 'Y_y_', hint: 'Forma de decir papá.' },
  { id: 'family2', kichwa: 'Mama', incomplete: 'M_m_', hint: 'Forma de decir mamá.' },
  { id: 'family3', kichwa: 'Wawa', incomplete: 'W_w_', hint: 'Significa niño/a o bebé.' },
  // Culture (Lección 5)
  { id: 'culture1', kichwa: 'Ayllu', incomplete: 'A_l_u', hint: 'Significa comunidad o familia extendida.' },
  { id: 'culture2', kichwa: 'Minga', incomplete: 'M_n_a', hint: 'Trabajo colectivo en beneficio de la comunidad.' },
  { id: 'culture3', kichwa: 'Tinkuy', incomplete: 'T_n_u_', hint: 'Un encuentro o reunión.' },
];


function getRandomWord(currentWordId?: string): WordChallenge {
  let availableWords = wordChallenges;
  if (currentWordId) {
    availableWords = wordChallenges.filter(w => w.id !== currentWordId);
  }
  if (availableWords.length === 0) return wordChallenges[0]; // Fallback
  return availableWords[Math.floor(Math.random() * availableWords.length)];
}

export default function WordCompletionPage() {
  const [currentWord, setCurrentWord] = useState<WordChallenge | null>(null);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect' | 'info'; message: string } | null>(null);
  const [showNextButton, setShowNextButton] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setCurrentWord(getRandomWord());
    setFeedback({type: 'info', message: '¡Escribe la palabra completa en Kichwa!'});
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
    if(feedback && feedback.type === 'incorrect') {
        setFeedback(null); // Clear incorrect feedback on new input
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!currentWord || !userInput.trim()) {
      setFeedback({type: 'incorrect', message: 'Por favor, escribe tu respuesta.'});
      return;
    }

    if (userInput.trim().toLowerCase() === currentWord.kichwa.toLowerCase()) {
      setFeedback({type: 'correct', message: '¡Muy bien! ¡Respuesta correcta!'});
      setShowNextButton(true);
      toast({
        title: "¡Correcto!",
        description: `"${currentWord.kichwa}" es la respuesta.`,
        className: "bg-green-500 text-white",
      });
    } else {
      setFeedback({type: 'incorrect', message: `No es correcto. La palabra era "${currentWord.kichwa}". ¡Sigue intentando con la próxima!`});
      setShowNextButton(true); // Show next button even if incorrect to move on
       toast({
        title: "Respuesta Incorrecta",
        description: `La palabra correcta era: ${currentWord.kichwa}`,
        variant: "destructive",
      });
    }
  };

  const handleNextWord = () => {
    setCurrentWord(getRandomWord(currentWord?.id));
    setUserInput('');
    setFeedback({type: 'info', message: '¡Escribe la palabra completa en Kichwa!'});
    setShowNextButton(false);
  };

  if (!currentWord) {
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
          <Edit3 className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">Completar la Palabra</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Usa la pista para adivinar la palabra Kichwa. ¡Escribe la palabra completa!
          </p>
        </div>

        <Card className="max-w-lg mx-auto shadow-xl rounded-xl">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-center text-accent">
              {currentWord.incomplete}
            </CardTitle>
            <CardDescription className="text-center text-md pt-2 flex items-center justify-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" /> Pista: {currentWord.hint}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="wordInput" className="sr-only">Tu respuesta</Label>
                <Input
                  id="wordInput"
                  type="text"
                  value={userInput}
                  onChange={handleInputChange}
                  placeholder="Escribe la palabra aquí"
                  className="text-center text-base p-4 rounded-lg"
                  disabled={showNextButton && feedback?.type === 'correct'}
                />
              </div>
              {!showNextButton ? (
                <Button type="submit" className="w-full text-lg p-4 rounded-lg bg-primary hover:bg-primary/90">
                  Verificar Respuesta
                </Button>
              ) : (
                <Button onClick={handleNextWord} className="w-full text-lg p-4 rounded-lg bg-accent hover:bg-accent/90">
                  Siguiente Palabra <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              )}
            </form>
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
