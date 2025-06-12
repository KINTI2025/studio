import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Star, Award, Gift, Music, BookText, Lock, Unlock, HomeIcon } from 'lucide-react';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';

const rewards = [
  { id: 'costume1', title: 'Traditional Poncho', type: 'Costume', unlocked: true, icon: 'https://placehold.co/100x100.png', dataAiHint: 'andean poncho textile' },
  { id: 'song1', title: 'Kichwa Lullaby', type: 'Song', unlocked: true, icon: 'https://placehold.co/100x100.png', dataAiHint: 'music notes andean flute' },
  { id: 'story1', title: 'The Condor and the Shepherdess', type: 'Story', unlocked: false, icon: 'https://placehold.co/100x100.png', dataAiHint: 'andean legend illustration' },
  { id: 'game1', title: 'Bonus Memory Game', type: 'Extra Game', unlocked: false, icon: 'https://placehold.co/100x100.png', dataAiHint: 'game controller bonus' },
  { id: 'costume2', title: 'Inti Raymi Outfit', type: 'Costume', unlocked: false, icon: 'https://placehold.co/100x100.png', dataAiHint: 'inti raymi costume' },
];

export default function RewardsPage() {
  const coins = 1250;
  const stars = 45;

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
          <Award className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-yellow-500 mb-2">Your Rewards</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            See your achievements and unlock amazing items with your earnings!
          </p>
        </div>

        <Card className="mb-8 p-6 shadow-lg rounded-xl bg-secondary/30">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-secondary-foreground text-center">Your Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row justify-around items-center gap-6">
            <div className="text-center">
              <Star className="h-10 w-10 text-yellow-400 mx-auto mb-1" />
              <p className="text-2xl font-bold text-secondary-foreground">{stars} Stars</p>
            </div>
            <div className="text-center">
              <Gift className="h-10 w-10 text-primary mx-auto mb-1" /> {/* Using Gift for coins */}
              <p className="text-2xl font-bold text-secondary-foreground">{coins} Coins</p>
            </div>
            <div className="w-full md:w-1/3">
              <p className="text-center text-secondary-foreground mb-1">Overall Progress</p>
              <Progress value={60} className="h-4" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {rewards.map((reward) => (
            <Card key={reward.id} className={`shadow-lg rounded-xl overflow-hidden flex flex-col ${reward.unlocked ? 'border-green-500 border-2' : 'border-muted-foreground/50'}`}>
              <Image src={reward.icon} alt={reward.title} width={150} height={150} className="w-full h-48 object-cover" data-ai-hint={reward.dataAiHint} />
              <CardHeader className="p-4">
                <CardTitle className="font-headline text-xl">{reward.title}</CardTitle>
                <CardDescription className="text-sm text-foreground/60">{reward.type}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0 mt-auto">
                {reward.unlocked ? (
                  <Button variant="ghost" className="w-full text-green-600" disabled>
                    <Unlock className="mr-2 h-4 w-4" /> Unlocked
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full">
                    <Lock className="mr-2 h-4 w-4" /> Unlock
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
