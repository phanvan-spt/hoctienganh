import React from 'react';
import { motion } from 'framer-motion';
import { CURRICULUM } from '../data/curriculum';
import { Level } from '../types';
import { Star, Lock, CheckCircle2 } from 'lucide-react';

interface PathProps {
  level: Level;
  completedLessons: string[];
  onStartLesson: (lessonId: string) => void;
}

export const Path = ({ level, completedLessons, onStartLesson }: PathProps) => {
  const units = CURRICULUM[level];

  return (
    <div className="flex flex-col items-center py-12 space-y-12 max-w-2xl mx-auto">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tight">
          {level} Adventure
        </h2>
        <p className="text-slate-500 font-medium">Follow the path to master English! 🌟</p>
      </div>

      <div className="relative w-full flex flex-col items-center gap-16">
        {/* Path Line */}
        <div className="absolute top-0 bottom-0 w-2 bg-slate-200 rounded-full -z-10" />

        {units.map((unit, index) => {
          const isCompleted = completedLessons.includes(unit.id);
          const isLocked = index > 0 && !completedLessons.includes(units[index - 1].id);
          const isCurrent = !isCompleted && !isLocked;

          // Zig-zag pattern
          const offset = index % 2 === 0 ? 'translate-x-12' : '-translate-x-12';

          return (
            <div key={unit.id} className={`relative flex items-center w-full justify-center ${offset}`}>
              <motion.button
                whileHover={!isLocked ? { scale: 1.1 } : {}}
                whileTap={!isLocked ? { scale: 0.9 } : {}}
                onClick={() => !isLocked && onStartLesson(unit.id)}
                className={`
                  w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-xl border-4 transition-all
                  ${isCompleted ? 'bg-green-400 border-green-500 text-white' : 
                    isCurrent ? 'bg-sky border-sky-600 text-white animate-bounce-slow' : 
                    'bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed'}
                `}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-10 h-10" />
                ) : isLocked ? (
                  <Lock className="w-8 h-8" />
                ) : (
                  <Star className="w-10 h-10 fill-white" />
                )}
                <span className="absolute -bottom-8 whitespace-nowrap font-black text-slate-700 text-sm uppercase">
                  {unit.name}
                </span>
              </motion.button>

              {/* Category Label */}
              {index % 5 === 0 && (
                <div className="absolute -left-32 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    {unit.category}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
