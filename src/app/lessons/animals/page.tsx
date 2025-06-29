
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

const lessonId = "animals";
const lessonTitle = "🐾 Animales andinos";
const vocabulary: LessonWord[] = [
  { kichwa: 'Llama', meaning: 'Llama', audioSrc: '/audio/animals/llama.mp3' },
  { kichwa: 'Alpaka', meaning: 'Alpaca', audioSrc: '/audio/animals/alpaka.mp3' },
  { kichwa: 'Kuntur', meaning: 'Cóndor', audioSrc: '/audio/animals/kuntur.mp3' },
  { kichwa: 'Wiskacha', meaning: 'Vizcacha', audioSrc: '/audio/animals/wiskacha.mp3' },
  { kichwa: 'Taruka', meaning: 'Venado andino', audioSrc: '/audio/animals/taruka.mp3' },
  { kichwa: 'Atallku', meaning: 'Zorro andino', audioSrc: '/audio/animals/atallku.mp3' },
  { kichwa: 'Ukucha', meaning: 'Ratón', audioSrc: '/audio/animals/ukucha.mp3' },
  { kichwa: 'Yakukuru', meaning: 'Sapo', audioSrc: '/audio/animals/yakuru.mp3' },
  { kichwa: 'Puma', meaning: 'Puma', audioSrc: '/audio/animals/puma.mp3' },
  { kichwa: 'Chakra michi', meaning: 'Gato montés', audioSrc: '/audio/animals/chakra_michi.mp3' },
  { kichwa: 'Apuchin', meaning: 'Espíritu del cóndor', audioSrc: '/audio/animals/apuchin.mp3' },
  { kichwa: 'Sacha runa', meaning: 'Ser del bosque (figura mitológica)', audioSrc: '/audio/animals/sacha_runa.mp3' },
  { kichwa: 'Añas', meaning: 'Zorrillo', audioSrc: '/audio/animals/añas.mp3' },
  { kichwa: 'Pishtaku', meaning: 'Ser mítico (que roba grasa)', audioSrc: '/audio/animals/pishtaku.mp3' },
  { kichwa: 'Qinchi', meaning: 'Ave (en general)', audioSrc: '/audio/animals/quinchi.mp3' },
];

export default function LessonAnimalsPage() {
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
            Conoce la fauna de los Andes en Kichwa. ¡Escucha y practica!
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
