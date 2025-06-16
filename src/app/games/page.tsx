
import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Gamepad2, Puzzle, Edit3, HomeIcon, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const games = [
  { id: 'word-completion', title: 'Completar la Palabra', description: 'Rellena las letras que faltan para completar palabras en Kichwa.', icon: Edit3, image: 'https://i.imgur.com/3ObhAs5.png', dataAiHint: 'kichwa word puzzle letter', path: '/games/word-completion' },
  { id: 'sentence-order', title: 'Ordenar la Frase', description: 'Ordena las palabras para formar frases correctas en Kichwa.', icon: Puzzle, image: 'https://placehold.co/300x150.png', dataAiHint: 'kichwa sentence structure blocks', path: '/games/sentence-order' },
];

export default function GamesPage() {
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
          <Gamepad2 className="h-16 w-16 text-accent mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent mb-2">Juegos Interactivos</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            ¡Diviértete mientras aprendes Kichwa! Elige un juego para empezar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {games.map((game) => {
            const IconComponent = game.icon;
            return (
              <Card key={game.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl overflow-hidden flex flex-col">
                <Image 
                  src={game.image} 
                  alt={game.title} 
                  width={300} 
                  height={150} 
                  className="w-full h-48 object-cover" 
                  data-ai-hint={game.dataAiHint}
                  unoptimized={game.image.includes('imgur.com')} 
                />
                <CardHeader className="p-6">
                  <div className="flex items-center mb-2">
                    <IconComponent className="h-8 w-8 text-accent mr-3" />
                    <CardTitle className="font-headline text-2xl text-accent">{game.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex-grow flex flex-col">
                  <CardDescription className="text-base text-foreground/70 mb-4 flex-grow">{game.description}</CardDescription>
                  <Button asChild className="w-full mt-auto text-lg p-3 rounded-lg bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href={game.path}>
                      Jugar <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </>
  );
}
