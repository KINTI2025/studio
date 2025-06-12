import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Gamepad2, Puzzle, Mic2, Ear, Edit3, HomeIcon } from 'lucide-react';
import Image from 'next/image';

const games = [
  { id: 'word-completion', title: 'Complete the Word', description: 'Fill in the missing letters to complete Kichwa words.', icon: Puzzle, image: 'https://placehold.co/150x100.png', dataAiHint: 'kichwa word puzzle' },
  { id: 'auditory-memory', title: 'Auditory Memory', description: 'Listen to Kichwa words and match them.', icon: Ear, image: 'https://placehold.co/150x100.png', dataAiHint: 'sound waves audio' },
  { id: 'sentence-order', title: 'Order the Sentence', description: 'Arrange words to form correct Kichwa sentences.', icon: Puzzle, image: 'https://placehold.co/150x100.png', dataAiHint: 'kichwa sentence structure' },
  { id: 'voice-response', title: 'Speak & Learn', description: 'Respond to prompts in Kichwa using your voice.', icon: Mic2, image: 'https://placehold.co/150x100.png', dataAiHint: 'microphone voice' },
  { id: 'draw-keyword', title: 'Draw the Word', description: 'Draw a picture representing a Kichwa keyword.', icon: Edit3, image: 'https://placehold.co/150x100.png', dataAiHint: 'andean drawing art' },
];

export default function GamesPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-start mb-6">
          <Button asChild variant="outline" className="text-lg p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <Link href="/" className="flex items-center gap-2">
              <HomeIcon className="h-5 w-5" /> Back to Home
            </Link>
          </Button>
        </div>
        <div className="text-center mb-12">
          <Gamepad2 className="h-16 w-16 text-accent mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent mb-2">Interactive Games</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Have fun while learning Kichwa! Choose a game to play.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => {
            const IconComponent = game.icon;
            return (
              <Card key={game.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl overflow-hidden flex flex-col">
                <Image src={game.image} alt={game.title} width={300} height={150} className="w-full h-40 object-cover" data-ai-hint={game.dataAiHint} />
                <CardHeader className="p-6">
                  <div className="flex items-center mb-2">
                    <IconComponent className="h-8 w-8 text-accent mr-3" />
                    <CardTitle className="font-headline text-2xl text-accent">{game.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex-grow flex flex-col">
                  <CardDescription className="text-base text-foreground/70 mb-4 flex-grow">{game.description}</CardDescription>
                  <Button className="w-full mt-auto text-lg p-3 rounded-lg bg-accent hover:bg-accent/90 text-accent-foreground">
                    Play Game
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
