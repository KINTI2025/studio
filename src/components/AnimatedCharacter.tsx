
"use client";

import Image from 'next/image';

interface AnimatedCharacterProps {
  mood?: 'idle' | 'correct' | 'incorrect';
  className?: string;
}

const characterAssets: Record<'idle' | 'correct' | 'incorrect', { src: string; alt: string; dataAiHint: string; message: string }> = {
  idle: { 
    src: 'https://placehold.co/150x200.png', 
    alt: 'Kunturín, tu guía Kichwa', 
    dataAiHint: 'andean condor guide neutral',
    message: '¡Vamos a aprender!'
  },
  correct: { 
    src: 'https://placehold.co/150x200.png', 
    alt: 'Kunturín celebrando', 
    dataAiHint: 'andean condor guide happy',
    message: '¡Excelente! ¡Muy bien!'
  },
  incorrect: { 
    src: 'https://placehold.co/150x200.png', 
    alt: 'Kunturín pensativo', 
    dataAiHint: 'andean condor guide thinking',
    message: 'Mmm, inténtalo de nuevo.'
  },
};

export function AnimatedCharacter({ mood = 'idle', className }: AnimatedCharacterProps) {
  const currentAsset = characterAssets[mood] || characterAssets.idle;

  return (
    <div className={`flex flex-col items-center text-center p-4 rounded-xl shadow-lg bg-card ${className}`}>
      <Image
        src={currentAsset.src}
        alt={currentAsset.alt}
        width={150}
        height={200}
        className="rounded-lg mb-4 object-cover"
        data-ai-hint={currentAsset.dataAiHint}
      />
      <p className={`font-semibold text-xl ${mood === 'correct' ? 'text-green-600 dark:text-green-400' : mood === 'incorrect' ? 'text-red-600 dark:text-red-400' : 'text-foreground'}`}>
        {currentAsset.message}
      </p>
    </div>
  );
}
