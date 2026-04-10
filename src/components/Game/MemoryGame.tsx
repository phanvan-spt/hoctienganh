import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Trophy, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { playSound } from '../../lib/sounds';
import confetti from 'canvas-confetti';

const CARDS = [
  { id: 1, word: 'Apple', image: 'https://picsum.photos/seed/apple/200/200' },
  { id: 2, word: 'Ball', image: 'https://picsum.photos/seed/ball/200/200' },
  { id: 3, word: 'Cat', image: 'https://picsum.photos/seed/cat/200/200' },
  { id: 4, word: 'Dog', image: 'https://picsum.photos/seed/dog/200/200' },
  { id: 5, word: 'Egg', image: 'https://picsum.photos/seed/egg/200/200' },
  { id: 6, word: 'Fish', image: 'https://picsum.photos/seed/fish/200/200' },
];

export const MemoryGame = () => {
  const [cards, setCards] = useState<any[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [showMatch, setShowMatch] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffled = [...CARDS, ...CARDS]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({ ...card, uniqueId: index }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setIsWon(false);
    setShowMatch(false);
  };

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].id)) return;

    playSound('click');
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].id === cards[second].id) {
        playSound('correct');
        setMatched(prev => [...prev, cards[first].id]);
        setFlipped([]);
        setShowMatch(true);
        setTimeout(() => setShowMatch(false), 1000);
        
        if (matched.length + 1 === CARDS.length) {
          playSound('clap');
          setIsWon(true);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      } else {
        setTimeout(() => {
          playSound('wrong');
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto relative">
      <AnimatePresence>
        {showMatch && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: [1, 1.2, 1], y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-green-400 text-white px-8 py-4 rounded-2xl font-black text-3xl shadow-2xl pointer-events-none"
          >
            🎉 Match! ✨
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800">Memory Match</h2>
          <p className="text-slate-500">Find all the pairs! Moves: {moves}</p>
        </div>
        <Button onClick={initializeGame} variant="outline" className="rounded-2xl border-2 border-slate-200 bouncy-button">
          <RefreshCw className="mr-2 h-4 w-4" /> Reset
        </Button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(card.id);
          return (
            <motion.div
              key={index}
              onClick={() => handleFlip(index)}
              className="aspect-square cursor-pointer perspective-1000"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`relative w-full h-full transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                {/* Front (Hidden) */}
                <div className="absolute inset-0 bg-sky rounded-3xl flex items-center justify-center backface-hidden shadow-md">
                  <Star className="h-12 w-12 text-white/30" />
                </div>
                {/* Back (Revealed) */}
                <div className="absolute inset-0 bg-white rounded-3xl flex flex-col items-center justify-center rotate-y-180 backface-hidden shadow-md border-2 border-sky/20 p-2">
                  <img src={card.image} alt={card.word} className="w-full h-2/3 object-contain" />
                  <p className="text-xs font-bold text-slate-600 mt-2">{card.word}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {isWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-secondary/10 border-2 border-secondary p-8 rounded-[2.5rem] text-center space-y-4"
          >
            <Trophy className="h-16 w-16 text-secondary mx-auto" />
            <h3 className="text-3xl font-black text-slate-800">You Won!</h3>
            <p className="text-slate-500">You found all pairs in {moves} moves.</p>
            <Button onClick={initializeGame} className="bg-secondary text-white rounded-2xl px-8 py-4 font-bold bouncy-button">
              Play Again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};
