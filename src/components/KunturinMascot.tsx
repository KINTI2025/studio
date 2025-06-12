import Image from 'next/image';

interface KunturinMascotProps {
  size?: number;
  className?: string;
}

export function KunturinMascot({ size = 200, className }: KunturinMascotProps) {
  return (
    <div className={className}>
      <Image
        src={`https://placehold.co/${size}x${size}.png`}
        alt="Kunturín, the Andean Condor Mascot"
        width={size}
        height={size}
        className="rounded-full shadow-lg object-cover"
        data-ai-hint="andean condor cartoon friendly"
      />
      {/* data-ai-hint for animation: "Kunturín flapping wings animation" */}
    </div>
  );
}
