
"use client";

import Image from 'next/image';

interface AnimatedCharacterProps {
  mood?: 'idle' | 'correct' | 'incorrect' | 'completed';
  className?: string;
}

const characterAssets: Record<'idle' | 'correct' | 'incorrect' | 'completed', { src: string; alt: string; dataAiHint: string; message: string }> = {
  idle: {
    src: 'https://placehold.co/150x200.png', // Puedes cambiar esta URL
    alt: 'Personaje animado indígena, tu guía de Kichwa',
    dataAiHint: 'indigenous guide cartoon', 
    message: '¡Vamos a aprender!'
  },
  correct: {
    src: 'https://placehold.co/150x200.png', // Puedes cambiar esta URL
    alt: 'Personaje animado indígena celebrando tu respuesta correcta',
    dataAiHint: 'indigenous guide happy', 
    message: '¡Excelente! ¡Muy bien!'
  },
  incorrect: {
    src: 'https://placehold.co/150x200.png', // Puedes cambiar esta URL
    alt: 'Personaje animado indígena pensativo ante una respuesta incorrecta',
    dataAiHint: 'indigenous guide thinking', 
    message: 'Mmm, inténtalo de nuevo.'
  },
  completed: {
    src: 'https://placehold.co/150x200.png', // Puedes cambiar esta URL
    alt: 'Personaje animado indígena feliz por completar la lección',
    dataAiHint: 'indigenous guide celebrating', 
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
        className="rounded-lg mb-4 object-contain"
        data-ai-hint={currentAsset.dataAiHint}
      />
      <p className={`font-semibold text-xl ${moodTextColor}`}>
        {currentAsset.message}
      </p>
    </div>
  );
}
