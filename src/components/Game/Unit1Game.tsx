import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Mic2, Trophy, Star, X, ArrowRight, CheckCircle2, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { useSpeech } from '../../hooks/useSpeech';
import { getAITeacherResponse } from '../../services/geminiService';
import confetti from 'canvas-confetti';
import Lottie from 'lottie-react';

import { playSound } from '../../lib/sounds';

interface Unit1GameProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

export const Unit1Game = ({ onComplete, onClose }: Unit1GameProps) => {
  const [step, setStep] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const nextStep = () => {
    if (step < 2) {
      setStep(prev => prev + 1);
    } else {
      onComplete(score);
    }
  };

  if (lives <= 0) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/90 flex flex-col items-center justify-center p-5 text-white">
        <h1 className="text-4xl font-black mb-4">Game Over! 💔</h1>
        <p className="text-xl mb-8">Don't worry, try again!</p>
        <Button onClick={onClose} className="bg-primary text-slate-900 rounded-2xl px-8 py-6 text-xl font-bold bouncy-button">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-r from-blue-300 to-purple-400 flex flex-col items-center p-5 text-white overflow-y-auto">
      <div className="w-full max-w-md flex justify-between items-center mb-2">
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <Heart key={i} className={`h-6 w-6 ${i < lives ? 'text-red-500 fill-red-500' : 'text-slate-400'}`} />
          ))}
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20 rounded-full">
          <X className="h-8 w-8" />
        </Button>
      </div>

      <h1 className="text-4xl font-bold mb-8 text-center">🎉 Learn English - Unit 1</h1>

      <div className="bg-white text-black rounded-2xl shadow-xl p-6 w-full max-w-md relative min-h-[400px] flex flex-col">
        <h2 className="text-xl font-bold mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" /> 
            Score: {score}
          </div>
          <Badge variant="outline" className="text-slate-400">Step {step}/3</Badge>
        </h2>

        {score >= 20 && (
          <div className="mb-4 mt-2 bg-yellow-300 text-black p-2 rounded text-center font-bold animate-bounce">
            🏆 You earned a badge!
          </div>
        )}

        <div className="flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {step === 1 && <GreetingGame key="step1" setScore={setScore} setLives={setLives} nextStep={nextStep} />}
            {step === 2 && <MatchNameGame key="step2" setScore={setScore} setLives={setLives} nextStep={nextStep} />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const GreetingGame = ({ setScore, setLives, nextStep }: { setScore: any, setLives: any, nextStep: () => void }) => {
  const { speak } = useSpeech();
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [lottieData, setLottieData] = useState<any>(null);

  useEffect(() => {
    speak("Hello! Choose the correct greeting!");
    fetch('https://assets3.lottiefiles.com/packages/lf20_myejig9v.json', { cache: 'force-cache' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (typeof data !== 'object') throw new Error('Response is not JSON');
        setLottieData(data);
      })
      .catch(e => console.warn("Failed to load Lottie in Game", e));
  }, [speak]);

  const handleAnswer = (answer: string) => {
    if (answer === 'Hello') {
      setFeedback('correct');
      playSound('correct');
      setScore((prev: number) => prev + 10);
      speak('Correct! Great job!');
      setTimeout(() => {
        setFeedback(null);
        nextStep();
      }, 1500);
    } else {
      setFeedback('incorrect');
      playSound('wrong');
      setLives((l: number) => l - 1);
      speak('Oops! Try again!');
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={feedback === 'incorrect' ? { x: [-10, 10, -10, 10, 0] } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-md w-full space-y-8 text-center"
    >
      {feedback === 'correct' && (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          className="bg-green-400 p-4 rounded-xl text-white font-bold text-xl absolute top-0 left-0 right-0 z-10"
        >
          🎉 Correct!
        </motion.div>
      )}
      <div className="space-y-4">
        <h2 className="text-3xl font-black text-slate-800">👋 Choose the correct greeting!</h2>
        <p className="text-slate-500">Listen and choose the right word.</p>
      </div>

      <div className="relative w-48 h-48 mx-auto">
        {lottieData ? (
          <Lottie animationData={lottieData} loop={true} className="w-full h-full" />
        ) : (
          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt="Character"
            className="w-full h-full object-contain animate-bounce"
          />
        )}
        <Button 
          size="icon"
          className="absolute bottom-0 right-0 h-12 w-12 rounded-full bg-sky hover:bg-sky/90 text-white shadow-lg bouncy-button"
          onClick={() => speak('Hello')}
        >
          <Volume2 className="h-6 w-6" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button 
          onClick={() => handleAnswer('Hello')}
          className={`h-20 text-2xl font-bold rounded-2xl bouncy-button bg-green-400 hover:bg-green-500 text-white`}
        >
          Hello
        </Button>
        <Button 
          onClick={() => handleAnswer('Goodbye')}
          className={`h-20 text-2xl font-bold rounded-2xl bouncy-button bg-red-400 hover:bg-red-500 text-white`}
        >
          Goodbye
        </Button>
      </div>
    </motion.div>
  );
};

const MatchNameGame = ({ setScore, setLives, nextStep }: { setScore: any, setLives: any, nextStep: () => void }) => {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isDropped, setIsDropped] = useState(false);
  const options = ['Minh', 'Alex', 'Sunny'];
  const correctWord = 'Minh';

  const handleDrop = (word: string) => {
    if (word === correctWord) {
      setSelectedWord(word);
      setIsDropped(true);
      setFeedback('correct');
      playSound('correct');
      setScore((s: number) => s + 10);
      setTimeout(() => {
        setFeedback(null);
        nextStep();
      }, 1500);
    } else {
      setFeedback('incorrect');
      playSound('wrong');
      setLives((l: number) => l - 1);
      setTimeout(() => {
        setFeedback(null);
      }, 1000);
    }
  };

  return (
    <div className="text-center relative w-full space-y-8">
      {feedback === 'correct' && (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          className="bg-green-400 p-4 rounded-xl text-white font-bold text-xl absolute -top-12 left-0 right-0 z-10"
        >
          🎉 Correct!
        </motion.div>
      )}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800">✏️ Drag the name to the box</h2>
        <p className="text-slate-500 font-medium italic">"Hello, I'm ____"</p>
      </div>

      <div className="bg-slate-50 p-8 rounded-3xl border-4 border-dashed border-slate-200 min-h-[100px] flex items-center justify-center relative">
        <p className="text-3xl font-black text-slate-800">
          Hello, I'm <span className={`inline-block min-w-[120px] px-4 py-1 rounded-xl border-2 border-slate-300 ${isDropped ? 'bg-sky text-white border-sky' : 'bg-white/50 text-transparent'}`}>
            {selectedWord || '____'}
          </span>
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {options.map((word) => (
          <motion.div
            key={word}
            drag
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              // Simple collision detection for the drop zone
              if (Math.abs(info.offset.y) < -50) {
                handleDrop(word);
              }
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`
              px-8 py-4 rounded-2xl text-xl font-bold shadow-md cursor-grab active:cursor-grabbing
              ${isDropped && selectedWord === word ? 'opacity-0 pointer-events-none' : 'bg-white text-slate-700 border-2 border-slate-100 hover:border-sky'}
            `}
          >
            {word}
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-slate-400">Drag the word up to the box!</p>
    </div>
  );
};

// Removed SpeakingGame component
