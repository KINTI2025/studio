import Link from 'next/link';
import { Bird } from 'lucide-react'; // Placeholder for Kunturín icon

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Bird className="h-8 w-8 text-primary" data-ai-hint="condor logo" />
          <span className="font-headline text-2xl font-bold text-primary">Kichwa Kuntur</span>
        </Link>
        {/* Navigation items can be added here if needed */}
      </div>
    </header>
  );
}
