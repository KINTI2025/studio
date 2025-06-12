
"use client";
import React, { useState, useEffect, useCallback } from 'react';
import type { LessonWord, QuizQuestion } from './QuizQuestion';
import { generateQuizQuestions } from './quizUtils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { markLessonAsCompleted } from '@/lib/progressUtils';
import { useToast } from "@/hooks/use-toast";

interface QuizInteractiveProps {
  lessonId: string; // Added lessonId
  lessonTitle: string;
  vocabulary: LessonWord[];
  setCharacterMood: (mood: 'idle' | 'correct' | 'incorrect' | 'completed') => void;
}

export function QuizInteractive({ lessonId, lessonTitle, vocabulary, setCharacterMood }: QuizInteractiveProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userSelection, setUserSelection] = useState<{ selectedMeaning: string; isCorrect: boolean } | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isLessonCompleted, setIsLessonCompleted] = useState(false);
  const { toast } = useToast();

  const totalQuestions = questions.length;

  const loadQuestions = useCallback(() => {
    const newQuestions = generateQuizQuestions(vocabulary, 5); // Generar 5 preguntas
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setUserSelection(null);
    setShowFeedback(false);
    setScore(0);
    setIsLessonCompleted(false);
    if (newQuestions.length > 0) {
      setCharacterMood('idle');
    }
  }, [vocabulary, setCharacterMood]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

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
      markLessonAsCompleted(lessonId); // Mark lesson as completed
      toast({
        title: "¡Progreso Guardado!",
        description: `Has completado la lección: ${lessonTitle}.`,
        variant: "default",
        className: "bg-green-500 text-white",
      });
    }
  }, [currentQuestionIndex, totalQuestions, setCharacterMood, lessonId, lessonTitle, toast]);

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
  }, [showFeedback, currentQuestion, setCharacterMood]);


  if (totalQuestions === 0 && vocabulary.length > 0) {
    return (
      <Card className="shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
             <Lightbulb className="h-8 w-8 mr-3 text-accent" /> ¡Practica con Kunturín!
          </CardTitle>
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
            <Button onClick={loadQuestions} className="w-full text-lg p-3 bg-primary hover:bg-primary/90">
                Practicar de Nuevo
            </Button>
        </CardFooter>
      </Card>
    );
  }

  if (!currentQuestion) {
    return (
      <Card className="shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <Lightbulb className="h-8 w-8 mr-3 text-accent" /> Lección no disponible
            </CardTitle>
        </CardHeader>
        <CardContent>
          <p>No hay preguntas para esta lección en este momento.</p>
          {vocabulary.length > 0 && questions.length === 0 && (
            <Button onClick={loadQuestions} className="mt-4">Intentar cargar preguntas de nuevo</Button>
          )}
        </CardContent>
      </Card>
    );
  }
  
  const progressPercentage = totalQuestions > 0 ? ((currentQuestionIndex + 1) / totalQuestions) * 100 : 0;

  return (
    <Card className="shadow-xl rounded-xl">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
             <Lightbulb className="h-8 w-8 mr-3 text-accent" /> Pregunta {currentQuestionIndex + 1}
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
          let buttonClasses = "w-full justify-start text-left p-4 text-md rounded-lg h-auto min-h-[60px] transition-all duration-300 ease-in-out flex items-center";
          let icon = null;

          if (showFeedback) {
            const isSelectedOption = option.meaning === userSelection?.selectedMeaning;
            const isCorrectOption = option.meaning === currentQuestion.correctAnswer.meaning;

            if (isSelectedOption) {
              if (userSelection?.isCorrect) {
                buttonClasses += " bg-green-500 hover:bg-green-600 text-white border-green-700";
                icon = <CheckCircle className="mr-2 h-5 w-5 shrink-0" />;
              } else {
                buttonClasses += " bg-red-500 hover:bg-red-600 text-white border-red-700";
                icon = <XCircle className="mr-2 h-5 w-5 shrink-0" />;
              }
            } else if (isCorrectOption) {
              buttonClasses += " border-green-500 ring-2 ring-green-300"; // Subtle highlight for correct if wrong one chosen
            } else {
                 buttonClasses += " opacity-60 cursor-not-allowed"; 
            }
          } else {
             buttonClasses += " hover:bg-primary/10 dark:hover:bg-primary/20";
          }
          
          const displayKichwa = currentQuestion.questionType === 'meaningToKichwa' || showFeedback;
          const displayMeaning = currentQuestion.questionType === 'kichwaToMeaning' || showFeedback;

          return (
            <Button
              key={index}
              variant="outline"
              className={buttonClasses}
              onClick={() => handleOptionClick(option)}
              disabled={showFeedback}
            >
              {icon}
              <span className="flex-1">
                {displayKichwa && option.kichwa}
                {displayKichwa && displayMeaning && " – "}
                {displayMeaning && `(${option.meaning})`}
              </span>
            </Button>
          );
        })}
      </CardContent>
      {showFeedback && (
         <CardFooter className="flex-col items-stretch gap-2">
            {!userSelection?.isCorrect && currentQuestion.correctAnswer && (
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-md text-sm text-yellow-700 dark:text-yellow-300">
                Respuesta correcta: <strong>{currentQuestion.correctAnswer.kichwa}</strong> ({currentQuestion.correctAnswer.meaning})
              </div>
            )}
            <Button onClick={advanceToNextStep} className="w-full text-lg p-3 bg-primary hover:bg-primary/90">
                {currentQuestionIndex < totalQuestions - 1 ? 'Siguiente' : 'Finalizar Lección'} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
         </CardFooter>
      )}
    </Card>
  );
}
