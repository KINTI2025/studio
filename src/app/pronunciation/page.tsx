import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Voicemail, PlayCircle, HomeIcon } from 'lucide-react';

const pronunciationItems = [
  { id: 'alli-puncha', kichwa: 'Alli puncha', meaning: 'Good day', audioSrc: '/audio/placeholder.mp3' },
  { id: 'yupa-yupay', kichwa: 'Yupa yupay', meaning: 'Thank you', audioSrc: '/audio/placeholder.mp3' },
  { id: 'ari', kichwa: 'Ari', meaning: 'Yes', audioSrc: '/audio/placeholder.mp3' },
  { id: 'mana', kichwa: 'Mana', meaning: 'No', audioSrc: '/audio/placeholder.mp3' },
  { id: 'allku', kichwa: 'Allku', meaning: 'Dog', audioSrc: '/audio/placeholder.mp3' },
  { id: 'kuntur', kichwa: 'Kuntur', meaning: 'Condor', audioSrc: '/audio/placeholder.mp3' },
];

export default function PronunciationPage() {
  // In a real app, clicking Play would use an audio player.
  const playAudio = (src: string) => {
    alert(`Playing audio from: ${src} (Placeholder)`);
  };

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
          <Voicemail className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-orange-500 mb-2">Pronunciation Guide</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Listen to native speakers and perfect your Kichwa pronunciation!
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
                <Button variant="ghost" size="icon" onClick={() => playAudio(item.audioSrc)} aria-label={`Play pronunciation for ${item.kichwa}`}>
                  <PlayCircle className="h-8 w-8 text-orange-500 hover:text-orange-600" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center mt-8 text-sm text-muted-foreground">
          (Audio playback is a placeholder. Real audio recordings would be used.)
        </p>
      </main>
    </>
  );
}
