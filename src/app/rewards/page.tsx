
"use client";

import { useState, useEffect } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Star, Award, Gift, Lock, Unlock, HomeIcon, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';
import { getNumberOfCompletedLessons } from '@/lib/progressUtils';
import { useAuth } from '@/context/AuthContext'; // Import useAuth

interface RewardItem {
  id: string;
  title: string;
  type: string;
  icon: string;
  dataAiHint: string;
  unlocksAt: number; 
  unlocked: boolean; 
}

const initialRewardsData: Omit<RewardItem, 'unlocked'>[] = [
  { id: 'costume1', title: 'Poncho Tradicional', type: 'Disfraz', icon: 'https://placehold.co/100x100.png', dataAiHint: 'andean poncho textile', unlocksAt: 1 },
  { id: 'song1', title: 'Canción de Cuna Kichwa', type: 'Canción', icon: 'https://placehold.co/100x100.png', dataAiHint: 'music notes andean flute', unlocksAt: 2 },
  { id: 'story1', title: 'El Cóndor y la Pastora', type: 'Cuento', icon: 'https://placehold.co/100x100.png', dataAiHint: 'andean legend illustration', unlocksAt: 3 },
  { id: 'game1', title: 'Juego de Memoria Extra', type: 'Juego Extra', icon: 'https://placehold.co/100x100.png', dataAiHint: 'game controller bonus', unlocksAt: 4 },
  { id: 'costume2', title: 'Traje de Inti Raymi', type: 'Disfraz', icon: 'https://placehold.co/100x100.png', dataAiHint: 'inti raymi costume', unlocksAt: 5 },
];

export default function RewardsPage() {
  const { user } = useAuth(); // Get user from AuthContext
  const [coins, setCoins] = useState(0); 
  const [stars, setStars] = useState(0); 
  const [overallProgress, setOverallProgress] = useState(0); 
  const [dynamicRewards, setDynamicRewards] = useState<RewardItem[]>(
    initialRewardsData.map(r => ({ ...r, unlocked: false })) // Initialize with locked state
  );
  const [isLoadingProgress, setIsLoadingProgress] = useState(true);

  // Assuming 5 total core lessons for progress calculation
  const totalCoreLessons = 5; 

  useEffect(() => {
    const fetchProgress = async () => {
      setIsLoadingProgress(true);
      if (user) { 
        try {
          const numCompleted = await getNumberOfCompletedLessons();
          
          setStars(numCompleted * 10); 
          setCoins(numCompleted * 50);
          setOverallProgress(totalCoreLessons > 0 ? (numCompleted / totalCoreLessons) * 100 : 0);

          const updatedRewards = initialRewardsData.map(reward => ({
            ...reward,
            unlocked: numCompleted >= reward.unlocksAt,
          }));
          setDynamicRewards(updatedRewards);
        } catch (error) {
          console.error("Failed to fetch user progress:", error);
          // Reset to default on error
          setStars(0);
          setCoins(0);
          setOverallProgress(0);
          setDynamicRewards(initialRewardsData.map(r => ({ ...r, unlocked: false })));
        }
      } else {
        // No user logged in, reset to defaults or show placeholder
        setStars(0);
        setCoins(0);
        setOverallProgress(0);
        setDynamicRewards(initialRewardsData.map(r => ({ ...r, unlocked: false })));
      }
      setIsLoadingProgress(false);
    };

    fetchProgress();
  }, [user]); // Re-fetch when user changes (login/logout)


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
          <Award className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-yellow-500 mb-2">Tus Recompensas</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            ¡Mira tus logros y desbloquea artículos increíbles con tus ganancias!
          </p>
        </div>

        <Card className="mb-8 p-6 shadow-lg rounded-xl bg-secondary/30">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-secondary-foreground text-center">Tu Progreso</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row justify-around items-center gap-6">
            {isLoadingProgress ? (
              <div className="flex items-center justify-center col-span-full py-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary mr-2" />
                <p className="text-lg">Cargando progreso...</p>
              </div>
            ) : user ? (
              <>
                <div className="text-center">
                  <Star className="h-10 w-10 text-yellow-400 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-secondary-foreground">{stars} Estrellas</p>
                </div>
                <div className="text-center">
                  <Gift className="h-10 w-10 text-primary mx-auto mb-1" /> 
                  <p className="text-2xl font-bold text-secondary-foreground">{coins} Monedas</p>
                </div>
                <div className="w-full md:w-1/3">
                  <p className="text-center text-secondary-foreground mb-1">Progreso General ({totalCoreLessons} Lecciones)</p>
                  <Progress value={overallProgress > 100 ? 100 : overallProgress} className="h-4" />
                </div>
              </>
            ) : (
                <p className="text-center text-secondary-foreground col-span-full">Inicia sesión para ver tu progreso.</p>
            )}
          </CardContent>
        </Card>

        {isLoadingProgress && !user ? null : ( // Don't show rewards grid if loading initial state without user
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dynamicRewards.map((reward) => (
                <Card key={reward.id} className={`shadow-lg rounded-xl overflow-hidden flex flex-col ${reward.unlocked ? 'border-green-500 border-2' : 'border-muted-foreground/50'}`}>
                <Image src={reward.icon} alt={reward.title} width={150} height={150} className="w-full h-48 object-cover" data-ai-hint={reward.dataAiHint} />
                <CardHeader className="p-4">
                    <CardTitle className="font-headline text-xl">{reward.title}</CardTitle>
                    <CardDescription className="text-sm text-foreground/60">{reward.type}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0 mt-auto">
                    {reward.unlocked ? (
                    <Button variant="ghost" className="w-full text-green-600 cursor-default" disabled>
                        <Unlock className="mr-2 h-4 w-4" /> Desbloqueado
                    </Button>
                    ) : (
                    <Button variant="outline" className="w-full" disabled> 
                        <Lock className="mr-2 h-4 w-4" /> {reward.unlocksAt === 1 ? `${reward.unlocksAt} lección` : `${reward.unlocksAt} lecciones`}
                    </Button>
                    )}
                </CardContent>
                </Card>
            ))}
            </div>
        )}
        {!user && !isLoadingProgress && (
             <p className="text-center mt-8 text-lg text-muted-foreground">Inicia sesión para desbloquear recompensas.</p>
        )}
      </main>
    </>
  );
}
