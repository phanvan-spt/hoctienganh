import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';

interface TeacherSunnyProps {
  className?: string;
  mood?: 'happy' | 'thinking' | 'waving';
  isSpeaking?: boolean;
}

const ANIMATIONS = {
  happy: 'https://assets3.lottiefiles.com/packages/lf20_myejig9v.json',
  thinking: 'https://assets3.lottiefiles.com/packages/lf20_qpwb7i3v.json',
  waving: 'https://assets3.lottiefiles.com/packages/lf20_u8o7ocjx.json'
};

export const TeacherSunny = ({ className = "w-40", mood = 'happy', isSpeaking = false }: TeacherSunnyProps) => {
  const [animationData, setAnimationData] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const url = ANIMATIONS[mood] || ANIMATIONS.happy;
    setError(false);
    
    fetch(url, { cache: 'force-cache' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (typeof data !== 'object') throw new Error('Response is not JSON');
        setAnimationData(data);
      })
      .catch(err => {
        console.warn("Lottie load failed, using fallback", err);
        setError(true);
      });
  }, [mood]);

  if (error || !animationData) {
    return (
      <div className={`${className} flex items-center justify-center bg-yellow-100 rounded-full aspect-square`}>
        <span className="text-6xl animate-bounce">🤖</span>
      </div>
    );
  }

  return (
    <div className={`${className} relative transition-transform duration-200 ${isSpeaking ? 'scale-110' : 'scale-100'}`}>
      <Lottie 
        animationData={animationData} 
        loop={true} 
      />
      {isSpeaking && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 items-end h-8">
          <div className="w-1 bg-yellow-400 animate-[bounce_1s_infinite]" style={{ height: '40%', animationDelay: '0s' }} />
          <div className="w-1 bg-yellow-400 animate-[bounce_1s_infinite]" style={{ height: '80%', animationDelay: '0.2s' }} />
          <div className="w-1 bg-yellow-400 animate-[bounce_1s_infinite]" style={{ height: '50%', animationDelay: '0.4s' }} />
        </div>
      )}
    </div>
  );
};
