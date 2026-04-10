import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, CheckCircle2, XCircle, Trophy, ArrowRight, BookOpen, Mic2, PenTool, Volume2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import confetti from 'canvas-confetti';

interface TestQuestion {
  id: number;
  type: 'listening' | 'reading' | 'writing' | 'speaking';
  question: string;
  image?: string;
  options?: string[];
  correctAnswer: string;
}

const MOCK_TEST_QUESTIONS: TestQuestion[] = [
  { id: 1, type: 'reading', question: 'Which picture shows a "dog"?', options: ['🐶', '🐱', '🐭'], correctAnswer: '🐶' },
  { id: 2, type: 'writing', question: 'Complete the word: A _ _ L E', options: ['P P', 'B B', 'T T'], correctAnswer: 'P P' },
  { id: 3, type: 'listening', question: 'Listen and choose: "The cat is on the mat."', options: ['🐱 🛋️', '🐱 📦', '🐱 🏠'], correctAnswer: '🐱 🛋️' },
];

export const MockTest = ({ level, onClose }: { level: string, onClose: () => void }) => {
  const [step, setStep] = useState<'start' | 'testing' | 'result'>('start');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    let timer: any;
    if (step === 'testing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setStep('result');
    }
    return () => clearInterval(timer);
  }, [step, timeLeft]);

  const handleAnswer = (answer: string) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: answer }));
    if (currentIdx < MOCK_TEST_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setStep('result');
      confetti({ particleCount: 150, spread: 70 });
    }
  };

  const score = MOCK_TEST_QUESTIONS.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.correctAnswer ? 1 : 0);
  }, 0);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col">
      <header className="bg-white border-b p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onClose}><XCircle /></Button>
          <h2 className="font-black text-slate-800">{level} Mock Test</h2>
        </div>
        {step === 'testing' && (
          <div className="flex items-center gap-2 bg-red-50 text-red-500 px-4 py-2 rounded-full font-bold">
            <Timer className="h-5 w-5" />
            <span>{formatTime(timeLeft)}</span>
          </div>
        )}
      </header>

      <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {step === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 max-w-md"
            >
              <div className="bg-pink-500/10 w-32 h-32 rounded-full flex items-center justify-center mx-auto">
                <GraduationCap className="h-16 w-16 text-pink-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-800">Ready for the test?</h3>
                <p className="text-slate-500">This test has 10 questions and you have 5 minutes. Good luck!</p>
              </div>
              <Button onClick={() => setStep('testing')} className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-2xl py-6 text-xl font-bold bouncy-button">
                Start Test
              </Button>
            </motion.div>
          )}

          {step === 'testing' && (
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full max-w-2xl space-y-8"
            >
              <div className="flex justify-between items-center">
                <Badge className="bg-slate-100 text-slate-500 border-none">Question {currentIdx + 1} of {MOCK_TEST_QUESTIONS.length}</Badge>
                <div className="flex gap-2">
                  {MOCK_TEST_QUESTIONS[currentIdx].type === 'reading' && <BookOpen className="h-5 w-5 text-sky" />}
                  {MOCK_TEST_QUESTIONS[currentIdx].type === 'writing' && <PenTool className="h-5 w-5 text-secondary" />}
                  {MOCK_TEST_QUESTIONS[currentIdx].type === 'listening' && <Volume2 className="h-5 w-5 text-accent" />}
                </div>
              </div>

              <Card className="rounded-[2.5rem] border-none shadow-xl overflow-hidden">
                <CardContent className="p-12 space-y-8">
                  <h3 className="text-3xl font-black text-slate-800 text-center">
                    {MOCK_TEST_QUESTIONS[currentIdx].question}
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    {MOCK_TEST_QUESTIONS[currentIdx].options?.map((option, i) => (
                      <Button
                        key={i}
                        onClick={() => handleAnswer(option)}
                        variant="outline"
                        className="h-20 rounded-2xl text-2xl border-2 border-slate-100 hover:border-pink-500/50 hover:bg-pink-50/50 bouncy-button"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 max-w-md"
            >
              <div className="bg-yellow-400 w-48 h-48 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                <Trophy className="h-24 w-24 text-white" />
              </div>
              <div className="space-y-2">
                <h2 className="text-5xl font-black text-slate-800">Test Finished!</h2>
                <p className="text-slate-500 text-xl">You scored {score} out of {MOCK_TEST_QUESTIONS.length}</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <p className="text-slate-400 font-bold uppercase text-xs mb-2">Your Grade</p>
                <p className={`text-4xl font-black ${score === MOCK_TEST_QUESTIONS.length ? 'text-secondary' : 'text-amber-500'}`}>
                  {score === MOCK_TEST_QUESTIONS.length ? 'EXCELLENT! 🌟' : 'GREAT EFFORT! 💪'}
                </p>
              </div>
              <Button onClick={onClose} className="w-full bg-slate-900 text-white rounded-2xl py-6 text-xl font-bold bouncy-button">
                Back to Dashboard
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const GraduationCap = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
);
