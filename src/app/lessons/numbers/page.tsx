
"use client";
import { useState, useRef } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, BookOpen, PlayCircle, PauseCircle } from 'lucide-react';
import { AnimatedCharacter } from '@/components/AnimatedCharacter';
import type { LessonWord } from '@/components/QuizQuestion';
import { QuizInteractive } from '@/components/QuizInteractive';

const lessonId = "numbers";
const lessonTitle = "🔢 Números y conteo";
const vocabulary: LessonWord[] = [
  { kichwa: 'Shuk', meaning: 'Uno', audioSrc: '/audio/numbers/uno.mp3' },
  { kichwa: 'Ishkay', meaning: 'Dos', audioSrc: '/audio/numbers/dos.mp3' },
  { kichwa: 'Kimsa', meaning: 'Tres', audioSrc: '/audio/numbers/tres.mp3' },
  { kichwa: 'Chusku', meaning: 'Cuatro', audioSrc: '/audio/numbers/4.mp3' },
  { kichwa: 'Pichka', meaning: 'Cinco', audioSrc: '/audio/numbers/5.mp3' },
  { kichwa: 'Sukta', meaning: 'Seis', audioSrc: '/audio/numbers/6.mp3' },
  { kichwa: 'Kanchis', meaning: 'Siete', audioSrc: '/audio/numbers/7.mp3' },
  { kichwa: 'Pusak', meaning: 'Ocho', audioSrc: '/audio/numbers/8.mp3' },
  { kichwa: 'Iskun', meaning: 'Nueve', audioSrc: '/audio/numbers/9.mp3' },
  { kichwa: 'Chunka', meaning: 'Diez', audioSrc: '/audio/numbers/10.mp3' },
  { kichwa: 'Chunka shuk', meaning: 'Once', audioSrc: '/audio/numbers/11.mp3' },
  { kichwa: 'Chunka ishkay', meaning: 'Doce', audioSrc: '/audio/numbers/doce.mp3' },
  { kichwa: 'Ishkay chunka', meaning: 'Veinte', audioSrc: '/audio/numbers/20.mp3' },
  { kichwa: 'Pachak', meaning: 'Cien', audioSrc: '/audio/numbers/100.mp3' },
  { kichwa: 'Waranka', meaning: 'Mil', audioSrc: '/audio/numbers/1000.mp3' },
];

export default function LessonNumbersPage() {
  const [characterMood, setCharacterMood] = useState<'idle' | 'correct' | 'incorrect' | 'completed'>('idle');
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = (src: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
    }

    if (playingAudio === src) {
      setPlayingAudio(null);
      audioRef.current = null;
      return;
    }

    if (src && !src.includes('placeholder.mp3')) {
      const audio = new Audio(src);
      audioRef.current = audio;
      
      audio.onended = () => {
        setPlayingAudio(null);
        audioRef.current = null;
      };

      audio.play().catch(error => {
        console.error("Error al reproducir audio:", error);
        alert("No se pudo reproducir el audio. Verifica la ruta del archivo y la consola.");
        setPlayingAudio(null);
        audioRef.current = null;
      });
      
      setPlayingAudio(src);
    } else {
      alert("Audio no disponible para esta palabra.");
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
           <Button asChild variant="outline" className="text-lg p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow w-full sm:w-auto">
            <Link href="/lessons" className="flex items-center justify-center sm:justify-start gap-2">
              <BookOpen className="h-5 w-5" /> Volver a Lecciones
            </Link>
          </Button>
          <Button asChild variant="outline" className="text-lg p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow w-full sm:w-auto">
            <Link href="/" className="flex items-center justify-center sm:justify-start gap-2">
              <HomeIcon className="h-5 w-5" /> Volver al Inicio
            </Link>
          </Button>
        </div>
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">{lessonTitle}</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Domina el arte de contar en Kichwa. ¡Escucha y practica!
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-8 p-6">
          <AnimatedCharacter mood={characterMood} className="w-full md:w-1/3 md:sticky top-24" />
          <div className="flex-1 space-y-6">
            <QuizInteractive lessonId={lessonId} lessonTitle={lessonTitle} vocabulary={vocabulary} setCharacterMood={setCharacterMood} />
          </div>
        </div>

        <h2 className="font-headline text-3xl font-bold text-primary mt-12 mb-6 text-center">Vocabulario de la Lección</h2>
        <div className="space-y-4 max-w-2xl mx-auto">
          {vocabulary.map((item, index) => (
            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-headline text-xl text-primary">{item.kichwa}</p>
                  <p className="text-sm text-muted-foreground">{item.meaning}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => playAudio(item.audioSrc)} aria-label={`Reproducir pronunciación para ${item.kichwa}`}>
                  {playingAudio === item.audioSrc ? (
                    <PauseCircle className="h-8 w-8 text-orange-500 hover:text-orange-600" />
                  ) : (
                    <PlayCircle className="h-8 w-8 text-orange-500 hover:text-orange-600" />
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center mt-8 text-sm text-muted-foreground">
          (Asegúrate de que los archivos de audio existan en las rutas especificadas en 'public'.)
        </p>
      </main>
    </>
  );
}
