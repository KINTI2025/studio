
"use client";

import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Voicemail, PlayCircle, HomeIcon } from 'lucide-react'; // Voicemail as placeholder icon

const pronunciationItems = [
  { id: 'alli-puncha', kichwa: 'Alli puncha', meaning: 'Buen día', audioSrc: '/audio/pronunciation/alli_puncha.mp3' },
  { id: 'yupaychani', kichwa: 'Yupaychani', meaning: 'Gracias', audioSrc: '/audio/pronunciation/yupaychani.mp3' },
  { id: 'ari', kichwa: 'Ari', meaning: 'Sí', audioSrc: '/audio/pronunciation/ari.mp3' },
  { id: 'mana', kichwa: 'Mana', meaning: 'No', audioSrc: '/audio/pronunciation/mana.mp3' },
  { id: 'allku', kichwa: 'Allku', meaning: 'Perro', audioSrc: '/audio/pronunciation/allku.mp3' },
  { id: 'kuntur', kichwa: 'Kuntur', meaning: 'Cóndor', audioSrc: '/audio/pronunciation/kuntur.mp3' },
];

export default function PronunciationPage() {
  const playAudio = (src: string) => {
    // En una aplicación real, aquí se usaría el API de Audio de HTML5 para reproducir el sonido.
    // new Audio(src).play();
    alert(`Intentando reproducir audio desde: ${src} (Marcador de posición - el archivo de audio real necesitaría existir en esta ruta)`);
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-start mb-6">
          <Button asChild variant="outline" className="text-lg p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <Link href="/" className="flex items-center gap-2">
              <HomeIcon className="h-5 w-5" /> Volver al Inicio
            </Link>
          </Button>
        </div>
        <div className="text-center mb-12">
          <Voicemail className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-orange-500 mb-2">Guía de Pronunciación</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            ¡Escucha y perfecciona tu pronunciación en Kichwa!
          </p>
        </div>

        <div className="space-y-4 max-w-2xl mx-auto">
          {pronunciationItems.map((item) => (
            <Card key={item.id} className="shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl">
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
          (La reproducción de audio es un marcador de posición. Necesitarías agregar los archivos .mp3 reales en la carpeta `public/audio/pronunciation/` para que funcionen).
        </p>
      </main>
    </>
  );
}
