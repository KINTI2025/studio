import Image from 'next/image';

interface KunturinMascotProps {
  size?: number;
  className?: string;
}

export function KunturinMascot({ size = 150, className }: KunturinMascotProps) {
  return (
    <div className={className}>
      <Image
        src="https://i.imgur.com/xzxZmg6.png"
        alt="Kunturín, la mascota cóndor andino sonriendo"
        width={size}
        height={size}
        className="rounded-full shadow-lg object-cover"
        data-ai-hint="andean condor friendly mascot"
        unoptimized={true} 
      />
    </div>
  );
}
