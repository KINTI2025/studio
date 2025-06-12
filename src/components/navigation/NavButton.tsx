import Link from 'next/link';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type React from 'react';

interface NavButtonProps extends ButtonProps {
  href: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function NavButton({ href, icon, children, className, variant = "default", ...props }: NavButtonProps) {
  return (
    <Button
      asChild
      variant={variant}
      className={cn(
        "h-auto min-h-[80px] w-full text-xl md:text-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 rounded-xl p-6 flex flex-col items-center justify-center gap-3",
        className
      )}
      {...props}
    >
      <Link href={href}>
        {icon && <div className="mb-2 h-10 w-10 [&_svg]:h-10 [&_svg]:w-10">{icon}</div>}
        <span className="font-headline text-center">{children}</span>
      </Link>
    </Button>
  );
}
