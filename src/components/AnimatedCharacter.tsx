
"use client";

import Image from 'next/image';

interface AnimatedCharacterProps {
  mood?: 'idle' | 'correct' | 'incorrect' | 'completed';
  className?: string;
}

const characterAssets: Record<'idle' | 'correct' | 'incorrect' | 'completed', { src: string; alt: string; dataAiHint: string; message: string }> = {
  idle: {
    src: 'https://placehold.co/150x200.png',
    alt: 'Kunturín, tu guía Kichwa con traje tradicional',
    dataAiHint: 'andean warrior waving', // Hint for the provided image
    message: '¡Vamos a aprender!'
  },
  correct: {
    src: 'https://placehold.co/150x200.png',
    alt: 'Kunturín celebrando tu respuesta correcta',
    dataAiHint: 'andean warrior happy', // Hint for a happy version of the new character
    message: '¡Excelente! ¡Muy bien!'
  },
  incorrect: {
    src: 'https://placehold.co/150x200.png',
    alt: 'Kunturín pensativo ante una respuesta incorrecta',
    dataAiHint: 'andean warrior thinking', // Hint for a thoughtful version of the new character
    message: 'Mmm, inténtalo de nuevo.'
  },
  completed: {
    src: 'https://placehold.co/150x200.png',
    alt: 'Kunturín feliz por completar la lección',
    dataAiHint: 'andean warrior celebrating', // Hint for a celebrating version of the new character
    message: '¡Felicidades! ¡Has completado la lección!'
  }
};

export function AnimatedCharacter({ mood = 'idle', className }: AnimatedCharacterProps) {
  const currentAsset = characterAssets[mood] || characterAssets.idle;

  let moodTextColor = 'text-foreground';
  if (mood === 'correct') {
    moodTextColor = 'text-green-600 dark:text-green-400';
  } else if (mood === 'incorrect') {
    moodTextColor = 'text-red-600 dark:text-red-400';
  } else if (mood === 'completed') {
    moodTextColor = 'text-blue-600 dark:text-blue-400';
  }


  return (
    <div className={`flex flex-col items-center text-center p-4 rounded-xl shadow-lg bg-card ${className}`}>
      <Image
        src={currentAsset.src}
        alt={currentAsset.alt}
        width={150}
        height={200}
        className="rounded-lg mb-4 object-contain" // Changed to object-contain to better fit potentially different aspect ratios
        data-ai-hint={currentAsset.dataAiHint}
      />
      <p className={`font-semibold text-xl ${moodTextColor}`}>
        {currentAsset.message}
      </p>
    </div>
  );
}
