
"use client";
import React, { useState, useEffect, useCallback } from 'react';
import type { LessonWord, QuizQuestion } from './QuizQuestion';
import { generateQuizQuestions } from '@/lib/quizUtils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';

interface QuizInteractiveProps {
  lessonTitle: string;
  vocabulary: LessonWord[];
  setCharacterMood: (mood: 'idle' | 'correct' | 'incorrect' | 'completed') => void;
}

export function QuizInteractive({ lessonTitle, vocabulary, setCharacterMood }: QuizInteractiveProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userSelection, setUserSelection] = useState<{ selectedMeaning: string; isCorrect: boolean } | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isLessonCompleted, setIsLessonCompleted] = useState(false);

  const totalQuestions = questions.length;

  useEffect(() => {
    const newQuestions = generateQuizQuestions(vocabulary);
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setUserSelection(null);
    setShowFeedback(false);
    setScore(0);
    setIsLessonCompleted(false);
    if (newQuestions.length > 0) {
      setCharacterMood('idle');
    }
  }, [vocabulary, lessonTitle, setCharacterMood]);

  const currentQuestion = questions[currentQuestionIndex];

  const advanceToNextStep = useCallback(() => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setUserSelection(null);
      setShowFeedback(false);
      setCharacterMood('idle');
    } else {
      setCharacterMood('completed');
      setIsLessonCompleted(true);
    }
  }, [currentQuestionIndex, totalQuestions, setCharacterMood]);

  const handleOptionClick = useCallback((selectedOption: LessonWord) => {
    if (showFeedback || !currentQuestion) return;

    const isCorrect = selectedOption.meaning === currentQuestion.correctAnswer.meaning;
    
    setUserSelection({ selectedMeaning: selectedOption.meaning, isCorrect });
    setShowFeedback(true);

    if (isCorrect) {
      setCharacterMood('correct');
      setScore(prevScore => prevScore + 1);
    } else {
      setCharacterMood('incorrect');
    }

    // No hay botón de "Continuar", el avance es automático después del feedback
    // setTimeout(advanceToNextStep, isCorrect ? 1500 : 3000); // Más tiempo para ver el error y la corrección
  }, [showFeedback, currentQuestion, setCharacterMood, advanceToNextStep]);


  if (totalQuestions === 0 && vocabulary.length > 0) {
    return (
      <Card className="shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Cargando Lección...</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Kunturín está preparando las preguntas...</p>
        </CardContent>
      </Card>
    );
  }
  
  if (isLessonCompleted) {
    return (
      <Card className="shadow-xl rounded-xl bg-green-50 dark:bg-green-900/30 border-green-500">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-green-700 dark:text-green-400 flex items-center">
            <CheckCircle className="h-8 w-8 mr-3" /> ¡Lección Completada!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-lg">
          <p>¡Felicidades! Has completado la lección: <strong>{lessonTitle}</strong>.</p>
          <p>Tu puntaje: <span className="font-bold">{score}</span> de <span className="font-bold">{totalQuestions}</span>.</p>
          <p className="text-sm text-green-600 dark:text-green-400">¡Sigue practicando para mejorar!</p>
        </CardContent>
        <CardFooter>
            <Button onClick={() => { // Lógica para reiniciar o volver
                const newQuestions = generateQuizQuestions(vocabulary);
                setQuestions(newQuestions);
                setCurrentQuestionIndex(0);
                setUserSelection(null);
                setShowFeedback(false);
                setScore(0);
                setIsLessonCompleted(false);
                if (newQuestions.length > 0) {
                  setCharacterMood('idle');
                }
            }} className="w-full text-lg p-3">
                Practicar de Nuevo
            </Button>
        </CardFooter>
      </Card>
    );
  }

  if (!currentQuestion) {
     // Esto puede pasar brevemente si vocabulary está vacío o si questions no se ha poblado
    return (
      <Card className="shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Lección no disponible</CardTitle>
        </CardHeader>
        <CardContent>
          <p>No hay preguntas para esta lección en este momento.</p>
        </CardContent>
      </Card>
    );
  }
  
  const progressPercentage = totalQuestions > 0 ? ((currentQuestionIndex +1) / totalQuestions) * 100 : 0;

  return (
    <Card className="shadow-xl rounded-xl">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <CardTitle className="font-headline text-2xl text-primary">
            Pregunta {currentQuestionIndex + 1}
          </CardTitle>
          <div className="text-sm text-muted-foreground">
            {currentQuestionIndex + 1} / {totalQuestions}
          </div>
        </div>
        <Progress value={progressPercentage} className="w-full h-3 mb-4" />
        <CardDescription className="text-xl pt-2 min-h-[60px]">
          {currentQuestion.questionText}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          let buttonClasses = "w-full justify-start text-left p-4 text-md rounded-lg h-auto min-h-[60px] transition-all duration-300 ease-in-out";
          let icon = null;

          if (showFeedback) {
            const isSelectedOption = option.meaning === userSelection?.selectedMeaning;
            const isCorrectOption = option.meaning === currentQuestion.correctAnswer.meaning;

            if (isSelectedOption) {
              if (userSelection?.isCorrect) {
                buttonClasses += " bg-green-500 hover:bg-green-600 text-white border-green-700";
                icon = <CheckCircle className="mr-2 h-5 w-5" />;
              } else {
                buttonClasses += " bg-red-500 hover:bg-red-600 text-white border-red-700";
                icon = <XCircle className="mr-2 h-5 w-5" />;
              }
            } else if (isCorrectOption) {
              buttonClasses += " bg-green-100 dark:bg-green-800/30 border-green-500 text-green-700 dark:text-green-400";
              // No icon for non-selected correct answer to avoid confusion, or a subtle one
            } else {
                 buttonClasses += " opacity-70 cursor-not-allowed"; // Opciones no seleccionadas y no correctas
            }
          } else {
             buttonClasses += " hover:bg-primary/10 dark:hover:bg-primary/20";
          }

          return (
            <Button
              key={index}
              variant="outline"
              className={buttonClasses}
              onClick={() => handleOptionClick(option)}
              disabled={showFeedback}
            >
              {icon}
              <span className="flex-1">{option.kichwa}</span>
              <span className="text-xs text-muted-foreground ml-2">({option.meaning})</span>
            </Button>
          );
        })}
      </CardContent>
      {showFeedback && (
         <CardFooter>
            <Button onClick={advanceToNextStep} className="w-full text-lg p-3 bg-primary hover:bg-primary/90 mt-4">
                {currentQuestionIndex < totalQuestions - 1 ? 'Siguiente' : 'Finalizar Lección'} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
         </CardFooter>
      )}
    </Card>
  );
}

