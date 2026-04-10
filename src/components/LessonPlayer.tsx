import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Volume2, 
  CheckCircle2, 
  Star, 
  Trophy,
  ArrowRight,
  BookOpen,
  Heart
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Lesson, VocabularyItem, QuizQuestion } from '../types';
import { useSpeech } from '../hooks/useSpeech';
import { playSound } from '../lib/sounds';
import confetti from 'canvas-confetti';

import { TeacherSunny } from './TeacherSunny';
import { Unit1Game } from './Game/Unit1Game';
import { AIChat } from './AIChat';
import { SpeakingRoom } from './SpeakingRoom';

import { MemoryGame } from './Game/MemoryGame';

interface LessonPlayerProps {
  lesson: Lesson;
  onClose: () => void;
  onComplete: (stars: number) => void;
}

export const LessonPlayer = ({ lesson, onClose, onComplete }: LessonPlayerProps) => {
  const [step, setStep] = useState<'intro' | 'vocabulary' | 'sentences' | 'game' | 'speaking' | 'ai-chat' | 'result'>('intro');
  const [subStep, setSubStep] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [lives, setLives] = useState(3);
  const { speak } = useSpeech();

  const totalSteps = lesson.vocabulary.length + lesson.sentences.length + 3; // +3 for game, speaking, chat
  const currentProgress = step === 'intro' ? 0 : 
                         step === 'vocabulary' ? (subStep / totalSteps) * 100 :
                         step === 'sentences' ? ((lesson.vocabulary.length + subStep) / totalSteps) * 100 :
                         step === 'game' ? ((lesson.vocabulary.length + lesson.sentences.length) / totalSteps) * 100 :
                         step === 'speaking' ? ((lesson.vocabulary.length + lesson.sentences.length + 1) / totalSteps) * 100 :
                         step === 'ai-chat' ? ((lesson.vocabulary.length + lesson.sentences.length + 2) / totalSteps) * 100 : 100;

  const handleNext = () => {
    if (step === 'intro') {
      setStep('vocabulary');
      setSubStep(0);
    } else if (step === 'vocabulary') {
      if (subStep < lesson.vocabulary.length - 1) {
        setSubStep(subStep + 1);
      } else {
        setStep('sentences');
        setSubStep(0);
      }
    } else if (step === 'sentences') {
      if (subStep < lesson.sentences.length - 1) {
        setSubStep(subStep + 1);
      } else {
        if (lesson.gameId) setStep('game');
        else if (lesson.speakingPrompt) setStep('speaking');
        else if (lesson.aiChatTopic) setStep('ai-chat');
        else {
          finishLesson();
        }
      }
    } else if (step === 'game') {
      if (lesson.speakingPrompt) setStep('speaking');
      else if (lesson.aiChatTopic) setStep('ai-chat');
      else {
        finishLesson();
      }
    } else if (step === 'speaking') {
      if (lesson.aiChatTopic) setStep('ai-chat');
      else {
        finishLesson();
      }
    } else if (step === 'ai-chat') {
      finishLesson();
    }
  };

  const finishLesson = () => {
    setStep('result');
    playSound('levelUp');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#4CAF50', '#2196F3', '#FF5722']
    });
  };

  const handleQuizAnswer = (answer: string) => {
    // This is now handled within specific games if needed, 
    // but standard lessons follow the 7-step template without a separate quiz step.
  };

  if (lives <= 0) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/95 flex flex-col items-center justify-center p-6 text-white">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6"
        >
          <div className="bg-red-500/20 p-8 rounded-full w-fit mx-auto">
            <Heart className="h-20 w-20 text-red-500" />
          </div>
          <h2 className="text-4xl font-black">Out of Lives! 💔</h2>
          <p className="text-slate-400 text-lg max-w-xs mx-auto">Don't give up! Take a quick break and try again.</p>
          <Button 
            onClick={onClose}
            className="bg-white text-slate-900 rounded-2xl px-12 py-6 text-xl font-bold bouncy-button shadow-xl w-full"
          >
            Try Again Later
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center justify-between bg-white border-b">
        <div className="flex items-center gap-4 flex-1 max-w-4xl mx-auto">
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="h-6 w-6" />
          </Button>
          <div className="flex-1">
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">
              <motion.div 
                animate={showFeedback === 'wrong' ? { x: [-5, 5, -5, 5, 0] } : {}}
                className="flex gap-1"
              >
                {[...Array(3)].map((_, i) => (
                  <Heart key={i} className={`h-4 w-4 ${i < lives ? 'text-red-500 fill-red-500' : 'text-slate-200'}`} />
                ))}
              </motion.div>
              <span>{Math.round(currentProgress)}%</span>
            </div>
            <Progress value={currentProgress} className="h-2 bg-slate-100" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center space-y-6 max-w-lg"
            >
              <div className="w-48 h-48 mx-auto">
                <TeacherSunny className="w-full h-full" mood="happy" />
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-t border-l border-slate-100 rotate-45" />
                <p className="text-xl font-bold text-slate-700">
                  "{lesson.aiIntro || `Hello! I'm Teacher Sunny. Let's learn about ${lesson.topic} today! Are you ready?`}"
                </p>
              </div>
              <h2 className="text-4xl font-black text-slate-800">{lesson.title}</h2>
              <Button onClick={handleNext} className="bg-secondary hover:bg-secondary/90 text-white rounded-2xl px-12 py-8 text-xl font-bold bouncy-button shadow-xl">
                Let's Go! 🚀
              </Button>
            </motion.div>
          )}

          {step === 'vocabulary' && (
            <motion.div
              key={`vocab-${subStep}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full max-w-2xl"
            >
              <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white">
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="md:w-1/2 aspect-square bg-slate-50 p-8">
                    <img 
                      src={lesson.vocabulary[subStep].image} 
                      alt={lesson.vocabulary[subStep].word} 
                      className="w-full h-full object-contain drop-shadow-xl"
                    />
                  </div>
                  <div className="md:w-1/2 p-12 flex flex-col justify-center space-y-6">
                    <Badge className="w-fit bg-sky/10 text-sky border-none">Vocabulary</Badge>
                    <div className="space-y-2">
                      <h3 className="text-5xl font-black text-slate-800">{lesson.vocabulary[subStep].word}</h3>
                      <p className="text-2xl text-slate-400 font-medium">{lesson.vocabulary[subStep].meaning}</p>
                    </div>
                    <Button 
                      onClick={() => speak(lesson.vocabulary[subStep].word)}
                      className="w-fit bg-primary text-slate-900 rounded-2xl px-6 py-4 font-bold flex gap-2 bouncy-button"
                    >
                      <Volume2 className="h-6 w-6" /> Listen
                    </Button>
                    <Button onClick={handleNext} className="mt-8 bg-secondary text-white rounded-2xl py-6 font-bold text-lg bouncy-button">
                      Next Word <ChevronRight className="ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'sentences' && (
            <motion.div
              key={`sentence-${subStep}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-12 max-w-3xl"
            >
              <Badge className="bg-accent/10 text-accent border-none px-6 py-2 text-lg">Read Aloud</Badge>
              <h3 className="text-5xl font-black text-slate-800 leading-tight">
                "{lesson.sentences[subStep]}"
              </h3>
              <div className="flex justify-center gap-6">
                <Button 
                  onClick={() => speak(lesson.sentences[subStep])}
                  size="icon" 
                  className="h-20 w-20 rounded-full bg-primary text-slate-900 bouncy-button shadow-lg"
                >
                  <Volume2 className="h-10 w-10" />
                </Button>
                <Button 
                  onClick={handleNext}
                  className="bg-secondary text-white rounded-3xl px-12 py-8 text-xl font-bold bouncy-button shadow-lg"
                >
                  Next <ChevronRight className="ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-4xl h-[600px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative"
            >
              <div className="absolute inset-0 z-10 overflow-y-auto p-8">
                {lesson.gameId === 'unit-1-game' ? (
                  <Unit1Game onComplete={() => handleNext()} onClose={() => setStep('sentences')} />
                ) : (
                  <MemoryGame />
                )}
                {lesson.gameId !== 'unit-1-game' && (
                  <div className="mt-8 flex justify-center">
                    <Button onClick={handleNext} className="bg-secondary text-white rounded-2xl px-12 py-4 font-bold bouncy-button">
                      Finish Game & Continue
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {step === 'speaking' && (
            <motion.div
              key="speaking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-4xl"
            >
              <Card className="rounded-[3rem] border-none shadow-2xl overflow-hidden">
                <CardContent className="p-12 text-center space-y-8">
                  <Badge className="bg-primary text-slate-900 px-6 py-2 text-lg">Step 5: Speaking Practice</Badge>
                  <h3 className="text-3xl font-black text-slate-800">Repeat after me:</h3>
                  <div className="bg-slate-50 p-8 rounded-3xl border-2 border-dashed border-slate-200">
                    <p className="text-4xl font-black text-sky">"{lesson.sentences[0]}"</p>
                  </div>
                  <div className="h-[400px]">
                    <SpeakingRoom />
                  </div>
                  <Button onClick={handleNext} className="bg-secondary text-white rounded-2xl px-12 py-6 text-xl font-bold bouncy-button">
                    Continue <ChevronRight className="ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'ai-chat' && (
            <motion.div
              key="ai-chat"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full max-w-2xl"
            >
              <Card className="rounded-[3rem] border-none shadow-2xl overflow-hidden">
                <CardContent className="p-12 text-center space-y-8">
                  <Badge className="bg-purple-500 text-white px-6 py-2 text-lg">Step 6: AI Chat</Badge>
                  <div className="w-32 h-32 mx-auto">
                    <TeacherSunny mood="happy" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-700">
                    Let's chat about <span className="text-purple-600">{lesson.topic}</span>!
                  </h3>
                  <div className="h-[400px] border rounded-3xl overflow-hidden shadow-inner bg-slate-50">
                    <AIChat />
                  </div>
                  <Button onClick={handleNext} className="bg-secondary text-white rounded-2xl px-12 py-6 text-xl font-bold bouncy-button">
                    Finish Lesson <ChevronRight className="ml-2" />
                  </Button>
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
              <div className="relative">
                <div className="bg-yellow-400 w-48 h-48 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                  <Trophy className="h-24 w-24 text-white" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-4 -right-4 bg-white p-4 rounded-full shadow-lg"
                >
                  <Star className="h-10 w-10 text-yellow-500 fill-yellow-500" />
                </motion.div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-5xl font-black text-slate-800">Well Done!</h2>
                <p className="text-slate-500 text-xl">You completed "{lesson.title}"</p>
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 grid grid-cols-2 gap-8">
                <div className="text-center">
                  <p className="text-slate-400 font-bold uppercase text-xs mb-1">Stars Earned</p>
                  <p className="text-3xl font-black text-yellow-600">+10</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-400 font-bold uppercase text-xs mb-1">Coins Earned</p>
                  <p className="text-3xl font-black text-amber-600">+50</p>
                </div>
              </div>

              {lesson.rewardBadge && (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-[2rem] text-white shadow-lg"
                >
                  <p className="text-xs font-bold uppercase opacity-80 mb-1">New Badge Earned!</p>
                  <p className="text-2xl font-black">🏆 {lesson.rewardBadge}</p>
                </motion.div>
              )}

              <Button 
                onClick={() => onComplete(10)}
                className="w-full bg-sky hover:bg-sky/90 text-white rounded-3xl py-8 text-2xl font-black bouncy-button shadow-xl"
              >
                Back to Map <ArrowRight className="ml-2 h-8 w-8" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
