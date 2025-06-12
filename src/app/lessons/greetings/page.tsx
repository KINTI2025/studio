
"use client";
import { useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, BookOpen, PlayCircle, Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import { AnimatedCharacter } from '@/components/AnimatedCharacter'; // Importar el nuevo componente

const lessonTitle = "🌞 Saludos y frases básicas";
const words = [
  { kichwa: 'Alli puncha', meaning: 'Buen día', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Alli chishi', meaning: 'Buenas tardes', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Alli tuta', meaning: 'Buenas noches', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Kawsankichu?', meaning: '¿Cómo estás?', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Ñukaka alli kani', meaning: 'Estoy bien', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Ñukaka manan alli kani', meaning: 'No estoy bien', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Alli shamushka', meaning: 'Bienvenido/a', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Shuk punchapi rikukama', meaning: 'Hasta mañana', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Tupananchiskama', meaning: 'Hasta luego', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Suma kawsay', meaning: 'Buena vida / vivir bien', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Yupaychani', meaning: 'Gracias', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Ama shina', meaning: 'No es así', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Rikuy', meaning: 'Mira', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Shamuway', meaning: 'Ven', audioSrc: '/audio/placeholder.mp3' },
  { kichwa: 'Ñukaka shutika ...', meaning: 'Mi nombre es...', audioSrc: '/audio/placeholder.mp3' },
];

export default function LessonGreetingsPage() {
  const [characterMood, setCharacterMood] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const playAudio = (src: string) => {
    alert(`Reproduciendo audio desde: ${src} (Marcador de posición)`);
  };

  const handleSimulateCorrect = () => {
    setCharacterMood('correct');
    setTimeout(() => setCharacterMood('idle'), 3000); // Volver a idle después de 3 segundos
  };

  const handleSimulateIncorrect = () => {
    setCharacterMood('incorrect');
    setTimeout(() => setCharacterMood('idle'), 3000); // Volver a idle después de 3 segundos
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
            Aprende estas palabras y frases esenciales en Kichwa. ¡Escucha y practica!
          </p>
        </div>

        {/* Sección Interactiva con Kunturín */}
        <Card className="mb-12 shadow-xl rounded-xl bg-secondary/20">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-accent flex items-center justify-center">
              <Lightbulb className="h-8 w-8 mr-3 text-accent" /> ¡Practica con Kunturín!
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center md:items-start gap-8 p-6">
            <AnimatedCharacter mood={characterMood} className="w-full md:w-1/3" />
            <div className="flex-1 space-y-6">
              <p className="text-lg text-foreground/90">
                Kunturín te ayudará a practicar. Aquí aparecerían preguntas interactivas.
              </p>
              <div className="p-4 border rounded-lg bg-background shadow-sm">
                <p className="font-semibold text-xl mb-3 text-primary">Pregunta de ejemplo:</p>
                <p className="text-lg mb-4">¿Qué significa "Alli puncha"?</p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start text-left p-3 text-base">A) Buenas noches</Button>
                  <Button variant="outline" className="w-full justify-start text-left p-3 text-base">B) Buen día</Button>
                  <Button variant="outline" className="w-full justify-start text-left p-3 text-base">C) Gracias</Button>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Button onClick={handleSimulateCorrect} className="w-full bg-green-500 hover:bg-green-600 text-white text-lg p-3 rounded-lg">
                  <CheckCircle className="mr-2 h-5 w-5" /> Simular Respuesta Correcta
                </Button>
                <Button onClick={handleSimulateIncorrect} className="w-full bg-red-500 hover:bg-red-600 text-white text-lg p-3 rounded-lg">
                  <XCircle className="mr-2 h-5 w-5" /> Simular Respuesta Incorrecta
                </Button>
              </div>
               <p className="text-sm text-muted-foreground text-center mt-4">
                (Estos botones son para demostrar la reacción de Kunturín. En una versión completa, la reacción sería automática según tu respuesta al cuestionario.)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Vocabulario */}
        <h2 className="font-headline text-3xl font-bold text-primary mb-6 text-center">Vocabulario de la Lección</h2>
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
