import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic2, Volume2, CheckCircle2, AlertCircle, RefreshCw, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { useSpeech } from '../hooks/useSpeech';
import { analyzePronunciation } from '../services/geminiService';

const CHALLENGES = [
  { text: "Hello, my name is Alex.", level: "Pre Starters" },
  { text: "I like eating apples.", level: "Pre Starters" },
  { text: "The brown cow is on the farm.", level: "Starters" },
  { text: "Can you see the yellow duck?", level: "Starters" },
];

export const SpeakingRoom = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [result, setResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { speak, startListening, isListening, transcript } = useSpeech();

  const challenge = CHALLENGES[currentIdx];

  const handleStopListening = async () => {
    // The transcript is updated in the hook. We need to wait for it.
    // In a real app, we might use a ref or a callback.
    // For now, let's assume the user clicks "Analyze" after speaking.
  };

  const handleAnalyze = async () => {
    if (!transcript) return;
    setIsAnalyzing(true);
    const analysis = await analyzePronunciation(transcript, challenge.text);
    setResult(analysis);
    setIsAnalyzing(false);
  };

  const nextChallenge = () => {
    setCurrentIdx((currentIdx + 1) % CHALLENGES.length);
    setResult(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-800">Speaking Room</h2>
        <p className="text-slate-500">Listen and repeat after Teacher Sunny!</p>
      </div>

      <Card className="rounded-[2.5rem] border-none shadow-xl overflow-hidden bg-white">
        <CardContent className="p-12 space-y-8">
          <div className="flex justify-center">
            <Badge className="bg-primary/10 text-primary border-none px-4 py-1">{challenge.level}</Badge>
          </div>

          <div className="text-center space-y-6">
            <h3 className="text-4xl font-black text-slate-800 leading-tight">
              "{challenge.text}"
            </h3>
            <Button 
              onClick={() => speak(challenge.text)}
              className="bg-primary text-slate-900 rounded-2xl px-6 py-4 font-bold bouncy-button"
            >
              <Volume2 className="mr-2 h-6 w-6" /> Listen
            </Button>
          </div>

          <div className="flex flex-col items-center gap-6 pt-8 border-t">
            <div className="relative">
              <Button
                onClick={startListening}
                disabled={isListening || isAnalyzing}
                className={`
                  h-24 w-24 rounded-full shadow-xl transition-all bouncy-button
                  ${isListening ? 'bg-red-500 animate-pulse' : 'bg-sky'}
                `}
              >
                <Mic2 className="h-10 w-10 text-white" />
              </Button>
              {isListening && (
                <motion.div
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 bg-red-500 rounded-full -z-10 opacity-20"
                />
              )}
            </div>
            <p className="font-bold text-slate-400">
              {isListening ? "Listening..." : transcript ? "I heard you!" : "Click to Speak"}
            </p>
          </div>

          {transcript && !isListening && (
            <div className="bg-slate-50 p-6 rounded-3xl space-y-4">
              <p className="text-sm font-bold text-slate-400 uppercase">You said:</p>
              <p className="text-xl font-medium text-slate-700 italic">"{transcript}"</p>
              {!result && (
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing}
                  className="w-full bg-secondary text-white rounded-2xl py-4 font-bold bouncy-button"
                >
                  {isAnalyzing ? "Analyzing..." : "Check Pronunciation"}
                </Button>
              )}
            </div>
          )}

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-800">Score</span>
                  <span className={`text-2xl font-black ${result.score > 70 ? 'text-secondary' : 'text-amber-500'}`}>
                    {result.score}/100
                  </span>
                </div>
                <Progress value={result.score} className="h-4 bg-slate-100" />
                
                <div className={`p-6 rounded-3xl flex gap-4 ${result.score > 70 ? 'bg-secondary/10' : 'bg-amber-50/50'}`}>
                  {result.score > 70 ? <CheckCircle2 className="h-8 w-8 text-secondary shrink-0" /> : <AlertCircle className="h-8 w-8 text-amber-500 shrink-0" />}
                  <div>
                    <p className="font-bold text-slate-800">{result.feedback}</p>
                    <p className="text-sm text-slate-500 mt-1">💡 {result.tips}</p>
                  </div>
                </div>

                <Button onClick={nextChallenge} className="w-full bg-slate-900 text-white rounded-2xl py-6 font-bold text-lg bouncy-button">
                  Next Challenge <RefreshCw className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
};
