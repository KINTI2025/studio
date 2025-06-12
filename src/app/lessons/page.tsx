import { SiteHeader } from '@/components/SiteHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookOpen, ArrowRight, HomeIcon } from 'lucide-react';
import Image from 'next/image';

const lessonCategories = [
  { id: 'greetings', title: 'Greetings & Basic Phrases', description: 'Learn how to say hello, goodbye, and other common phrases.', icon: 'https://placehold.co/100x100.png', dataAiHint: 'kichwa greeting symbol' },
  { id: 'numbers', title: 'Numbers & Counting', description: 'Master counting in Kichwa.', icon: 'https://placehold.co/100x100.png', dataAiHint: 'kichwa number symbol' },
  { id: 'animals', title: 'Andean Animals', description: 'Discover the Kichwa names for animals from the Andes.', icon: 'https://placehold.co/100x100.png', dataAiHint: 'llama alpaca condor' },
  { id: 'family', title: 'Family Members', description: 'Learn terms for family members.', icon: 'https://placehold.co/100x100.png', dataAiHint: 'kichwa family symbol' },
  { id: 'culture', title: 'Kichwa Culture', description: 'Explore aspects of Kichwa traditions and daily life.', icon: 'https://placehold.co/100x100.png', dataAiHint: 'andean culture textile' },
];

export default function LessonsPage() {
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
          <BookOpen className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">Kichwa Lessons</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Start your learning adventure! Choose a category to begin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessonCategories.map((category) => (
            <Card key={category.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl overflow-hidden flex flex-col">
              <CardHeader className="items-center text-center p-6 bg-secondary/30">
                <Image src={category.icon} alt={category.title} width={80} height={80} className="rounded-full mb-3" data-ai-hint={category.dataAiHint} />
                <CardTitle className="font-headline text-2xl text-primary">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-grow flex flex-col">
                <CardDescription className="text-base text-foreground/70 mb-4 flex-grow">{category.description}</CardDescription>
                <Button className="w-full mt-auto text-lg p-3 rounded-lg bg-primary hover:bg-primary/90">
                  Start Learning <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
