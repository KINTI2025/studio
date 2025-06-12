
"use client";

import Image from 'next/image';

interface AnimatedCharacterProps {
  mood?: 'idle' | 'correct' | 'incorrect' | 'completed';
  className?: string;
}

const characterAssets: Record<'idle' | 'correct' | 'incorrect' | 'completed', { src: string; alt: string; dataAiHint: string; message: string }> = {
  idle: {
    src: 'https://placehold.co/150x200.png', // Reemplaza esta URL con el enlace directo a tu imagen "idle"
    alt: 'Personaje animado indígena (sin fondo), tu guía de Kichwa',
    dataAiHint: 'indigenous character no-background guide',
    message: '¡Vamos a aprender!'
  },
  correct: {
    src: 'https://placehold.co/150x200.png', // Reemplaza si tienes una imagen específica para "correct"
    alt: 'Personaje animado indígena (sin fondo) celebrando tu respuesta correcta',
    dataAiHint: 'indigenous character no-background happy',
    message: '¡Excelente! ¡Muy bien!'
  },
  incorrect: {
    src: 'https://placehold.co/150x200.png', // Reemplaza si tienes una imagen específica para "incorrect"
    alt: 'Personaje animado indígena (sin fondo) pensativo ante una respuesta incorrecta',
    dataAiHint: 'indigenous character no-background thinking',
    message: 'Mmm, inténtalo de nuevo.'
  },
  completed: {
    src: 'https://placehold.co/150x200.png', // Reemplaza si tienes una imagen específica para "completed"
    alt: 'Personaje animado indígena (sin fondo) feliz por completar la lección',
    dataAiHint: 'indigenous character no-background celebrating',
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
