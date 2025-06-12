import { SiteHeader } from '@/components/SiteHeader';
import { LearningPathForm } from './LearningPathForm';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HomeIcon, Sparkles } from 'lucide-react';

export default function LearningPathPage() {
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
        <div className="text-center mb-8">
          <Sparkles className="h-16 w-16 text-teal-500 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-teal-500 mb-2">Tu Aventura de Aprendizaje</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Deja que Kunturín cree una ruta de aprendizaje única solo para ti. ¡Completa tus datos a continuación!
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <LearningPathForm />
        </div>
      </main>
    </>
  );
}
