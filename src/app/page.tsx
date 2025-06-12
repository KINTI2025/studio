import { SiteHeader } from '@/components/SiteHeader';
import { KunturinMascot } from '@/components/KunturinMascot';
import { NavButton } from '@/components/navigation/NavButton';
import { BookOpen, Gamepad2, Star, Voicemail, Sparkles, HomeIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col items-center text-center mb-12">
          <KunturinMascot size={150} className="mb-6" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">
            ¡Allinllachu! Welcome to Kichwa Kuntur!
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl">
            Kunturín is excited to guide you on your journey to learn Kichwa. Let's explore the wonders of Andean languages together!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <NavButton href="/lessons" icon={<BookOpen />} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Kichwa Lessons
          </NavButton>
          <NavButton href="/games" icon={<Gamepad2 />} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Interactive Games
          </NavButton>
          <NavButton href="/rewards" icon={<Star />} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            Rewards & Achievements
          </NavButton>
          <NavButton href="/pronunciation" icon={<Voicemail />} className="bg-orange-400 hover:bg-orange-500 text-white">
            Pronunciation Guide
          </NavButton>
          <NavButton href="/learning-path" icon={<Sparkles />} className="bg-teal-400 hover:bg-teal-500 text-white">
            Personalized Path
          </NavButton>
           <NavButton href="/story-time" icon={<HomeIcon />} className="bg-purple-400 hover:bg-purple-500 text-white col-span-1 md:col-span-2 lg:col-span-1">
            Story Time with Kunturín
          </NavButton>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Kichwa Kuntur. Let's learn and preserve our languages!
      </footer>
    </>
  );
}

// Placeholder for Story Time page if needed in future
// src/app/story-time/page.tsx
/*
import { SiteHeader } from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon } from 'lucide-react';
import Image from 'next/image';

export default function StoryTimePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-start mb-6">
          <Button asChild variant="outline">
            <Link href="/" className="flex items-center gap-2">
              <HomeIcon className="h-4 w-4" /> Back to Home
            </Link>
          </Button>
        </div>
        <h1 className="font-headline text-4xl font-bold text-primary mb-8 text-center">Story Time with Kunturín</h1>
        <div className="text-center">
          <Image src="https://placehold.co/600x400.png" alt="Story placeholder" width={600} height={400} className="mx-auto rounded-lg shadow-md mb-4" data-ai-hint="andean children story illustration" />
          <p className="text-lg text-foreground/80">Kunturín has many exciting stories to share! Coming soon...</p>
        </div>
      </main>
    </>
  );
}
*/
