
"use client";

import { SiteHeader } from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, Puzzle, Construction } from 'lucide-react';
import Image from 'next/image';

export default function SentenceOrderPage() {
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
            ¡Pon las palabras en el orden correcto para formar oraciones en Kichwa!
          </p>
        </div>

        <div className="max-w-md mx-auto text-center p-8 bg-card rounded-xl shadow-lg">
            <Construction className="h-24 w-24 text-accent mx-auto mb-6" />
            <h2 className="font-headline text-3xl text-accent mb-4">¡Próximamente!</h2>
            <p className="text-lg text-foreground/80 mb-6">
                Kunturín está trabajando duro para traerles este emocionante juego. ¡Vuelve pronto para probarlo!
            </p>
            <Image 
                src="https://placehold.co/400x200.png" 
                alt="Juego en construcción" 
                width={400} 
                height={200} 
                className="rounded-lg shadow-md mx-auto"
                data-ai-hint="construction site cartoon character"
            />
        </div>
      </main>
    </>
  );
}
