
"use client"; 
import { SiteHeader } from '@/components/SiteHeader';
import { KunturinMascot } from '@/components/KunturinMascot';
import { NavButton } from '@/components/navigation/NavButton';
import { Button } from '@/components/ui/button'; // Import Button for auth actions
import { BookOpen, Gamepad2, Star, Voicemail, Sparkles, HomeIcon, UserPlus, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';


export default function HomePage() {
  const { user, loading } = useAuth();

  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-10">
          <KunturinMascot size={150} className="mb-6" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">
            ¡Allinllachu! ¡Bienvenido a Kichwa Kuntur!
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl">
            Kunturín está emocionado de guiarte en tu viaje para aprender Kichwa. ¡Exploremos juntos las maravillas de las lenguas andinas!
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-32">
            {/* Puedes poner un spinner aquí si lo deseas, aunque AuthContext ya muestra uno global */}
          </div>
        ) : !user ? (
          <div className="flex flex-col items-center space-y-4 w-full max-w-xs">
            <Button asChild className="w-full text-lg p-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/signup">
                <UserPlus className="mr-2 h-5 w-5" /> Registrar
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full text-lg p-6 rounded-xl">
              <Link href="/login">
                <LogIn className="mr-2 h-5 w-5" /> Ya tengo cuenta
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto w-full">
            <NavButton href="/lessons" icon={<BookOpen />} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Lecciones de Kichwa
            </NavButton>
            <NavButton href="/games" icon={<Gamepad2 />} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Juegos Interactivos
            </NavButton>
            <NavButton href="/rewards" icon={<Star />} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Recompensas y Logros
            </NavButton>
            <NavButton href="/pronunciation" icon={<Voicemail />} className="bg-orange-400 hover:bg-orange-500 text-white">
              Guía de Pronunciación
            </NavButton>
            <NavButton href="/learning-path" icon={<Sparkles />} className="bg-teal-400 hover:bg-teal-500 text-white">
              Ruta Personalizada
            </NavButton>
            <NavButton href="/story-time" icon={<HomeIcon />} className="bg-purple-400 hover:bg-purple-500 text-white col-span-1 md:col-span-2 lg:col-span-1">
              Cuentos con Kunturín
            </NavButton>
          </div>
        )}
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Kichwa Kuntur. ¡Aprendamos y preservemos nuestras lenguas!
      </footer>
    </>
  );
}

// Marcador de posición para la página de Cuentos si se necesita en el futuro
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
              <HomeIcon className="h-4 w-4" /> Volver al Inicio
            </Link>
          </Button>
        </div>
        <h1 className="font-headline text-4xl font-bold text-primary mb-8 text-center">Cuentos con Kunturín</h1>
        <div className="text-center">
          <Image src="https://placehold.co/600x400.png" alt="Marcador de posición de cuento" width={600} height={400} className="mx-auto rounded-lg shadow-md mb-4" data-ai-hint="andean children story illustration" />
          <p className="text-lg text-foreground/80">¡Kunturín tiene muchas historias emocionantes para compartir! Próximamente...</p>
        </div>
      </main>
    </>
  );
}
*/
