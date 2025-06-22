
"use client";

import { useState, useRef } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Voicemail, PlayCircle, HomeIcon, PauseCircle } from 'lucide-react'; 

const pronunciationItems = [
  { id: 'alli-puncha', kichwa: 'Alli puncha', meaning: 'Buen día', audioSrc: '/audio/pronunciacion/Alli_puncha.mp3' },
  { id: 'yupaychani', kichwa: 'Yupaychani', meaning: 'Gracias', audioSrc: '/audio/pronunciacion/Yupaychani.mp3' },
  { id: 'ari', kichwa: 'Ari', meaning: 'Sí', audioSrc: '/audio/pronunciacion/ari.mp3' },
  { id: 'mana', kichwa: 'Mana', meaning: 'No', audioSrc: '/audio/pronunciacion/mana.mp3' },
  { id: 'allku', kichwa: 'Allku', meaning: 'Perro', audioSrc: '/audio/pronunciacion/Allku.mp3' },
  { id: 'kuntur', kichwa: 'Kuntur', meaning: 'Cóndor', audioSrc: '/audio/pronunciacion/Kuntur.mp3' },
];

export default function PronunciationPage() {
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
      alert("Audio no disponible para esta palabra o es un marcador de posición.");
    }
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
          (Asegúrate de que los archivos de audio existan en las rutas especificadas en 'public/audio/pronunciacion/'.)
        </p>
      </main>
    </>
  );
}
