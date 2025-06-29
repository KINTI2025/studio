"use client";

import Image from 'next/image';

interface AnimatedCharacterProps {
  mood?: 'idle' | 'correct' | 'incorrect' | 'completed';
  className?: string;
}

const characterAssets: Record<
  'idle' | 'correct' | 'incorrect' | 'completed',
  {
    type: 'image' | 'video';
    src: string;
    alt: string;
    dataAiHint: string;
    message: string;
  }
> = {
  idle: {
    type: 'image',
    src: 'https://i.imgur.com/2y9V6dd.png',
    alt: 'Personaje animado indígena (sin fondo), tu guía de Kichwa',
    dataAiHint: 'indigenous character no-background guide',
    message: '¡Vamos a aprender!',
  },
  correct: {
    type: 'video',
    src: 'https://i.imgur.com/yel9EtS.mp4',
    alt: 'Personaje animado indígena (sin fondo) celebrando tu respuesta correcta',
    dataAiHint: 'indigenous character no-background happy',
    message: '¡Excelente! ¡Muy bien!',
  },
  incorrect: {
    type: 'video',
    src: 'https://i.imgur.com/BVYjhTn.mp4',
    alt: 'Personaje animado indígena (sin fondo) pensativo ante una respuesta incorrecta',
    dataAiHint: 'indigenous character no-background thinking',
    message: 'Mmm, inténtalo de nuevo.',
  },
  completed: {
    type: 'image',
    src: 'https://placehold.co/150x200.png',
    alt: 'Personaje animado indígena (sin fondo) feliz por completar la lección',
    dataAiHint: 'indigenous character no-background celebrating',
    message: '¡Felicidades! ¡Has completado la lección!',
  },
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
       <div className="w-[150px] h-[200px] mb-4 flex items-center justify-center">
        {currentAsset.type === 'video' ? (
          <video
            key={currentAsset.src}
            src={currentAsset.src}
            width="150"
            height="200"
            autoPlay
            loop
            muted
            playsInline
            className="rounded-lg object-contain h-full w-full"
            data-ai-hint={currentAsset.dataAiHint}
          >
            Tu navegador no soporta la etiqueta de video.
          </video>
        ) : (
          <Image
            src={currentAsset.src}
            alt={currentAsset.alt}
            width={150}
            height={200}
            className="rounded-lg object-contain h-full w-full"
            data-ai-hint={currentAsset.dataAiHint}
            unoptimized={currentAsset.src.includes('imgur.com')}
          />
        )}
      </div>
      <p className={`font-semibold text-xl ${moodTextColor}`}>
        {currentAsset.message}
      </p>
    </div>
  );
}
