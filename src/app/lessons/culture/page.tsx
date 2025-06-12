
"use client";
import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, BookOpen, PlayCircle } from 'lucide-react';

const lessonTitle = "🧭 Cultura quichua";
const words = [
  { kichwa: 'Ayllu', meaning: 'Comunidad', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Minga', meaning: 'Trabajo comunitario', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Tinkuy', meaning: 'Encuentro o reunión', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Chakra', meaning: 'Parcela de cultivo', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Pachamama', meaning: 'Madre Tierra', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Inti', meaning: 'Sol', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Killa', meaning: 'Luna', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Pachakuti', meaning: 'Cambio del mundo/ciclo', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Sumaq kawsay', meaning: 'Buen vivir', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Wasi', meaning: 'Casa', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Taki', meaning: 'Canto', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Yachay', meaning: 'Saber/conocimiento', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Runa', meaning: 'Persona/humano', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Apus', meaning: 'Espíritus de las montañas', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Chakana', meaning: 'Cruz andina / símbolo espiritual', audioSrc: '/audio/placeholder.mp3' },
];

export default function LessonCulturePage() {
  const playAudio = (src: string) => {
    alert(`Reproduciendo audio desde: ${src} (Marcador de posición)`);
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
            Explora términos clave de la rica cultura Kichwa. ¡Escucha y practica!
          </p>
        </div>

        <div className="space-y-4 max-w-2xl mx-auto">
          {words.map((item, index) => (
            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-headline text-xl text-primary">{item.kichwa}</p>
                  <p className="text-sm text-muted-foreground">{item.meaning}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => playAudio(item.audioSrc)} aria-label={`Reproducir pronunciación para ${item.kichwa}`}>
                  <PlayCircle className="h-8 w-8 text-orange-500 hover:text-orange-600" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center mt-8 text-sm text-muted-foreground">
          (La reproducción de audio es un marcador de posición. Se utilizarían grabaciones de audio reales.)
        </p>
      </main>
    </>
  );
}
