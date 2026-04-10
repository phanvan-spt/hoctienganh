import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, BookOpen, Gamepad2, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { MOCK_LESSONS } from '../data';
import { Lesson } from '../types';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { getScore } from '../services';
import { TeacherSunny } from '../components/TeacherSunny';

export const Dashboard = ({ user, onStartLesson }: { user: any, onStartLesson: (l: Lesson) => void }) => {
  const navigate = useNavigate();
  const [score, setScore] = useState(user.stars);

  useEffect(() => {
    const load = async () => {
      if (auth.currentUser) {
        const data = await getScore(auth.currentUser.uid);
        if (data) setScore(data.score);
      }
    };
    load();
  }, [user.stars]); // Re-run if user.stars changes from App.tsx

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            <Avatar className="h-20 w-20 border-4 border-white shadow-xl">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="text-left">
              <Badge className="bg-sky/10 text-sky border-none px-4 py-1 text-sm font-bold mb-1">Level: {user.level}</Badge>
              <h1 className="text-3xl font-black text-slate-800 leading-tight">
                🎯 Dashboard
              </h1>
              <h2 className="text-xl font-bold text-slate-600 mt-1">
                Hi, {user.name}! 👋
              </h2>
            </div>
          </div>
          
          <p className="text-slate-500 text-lg">
            You've earned <span className="font-bold text-yellow-600">⭐ Score: {score}</span> so far. Keep going!
          </p>
          
          {user.badges && user.badges.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {user.badges.map((badge: string, i: number) => (
                <Badge key={i} className="bg-purple-100 text-purple-600 border-none px-3 py-1">
                  🏅 {badge}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
            <Button onClick={() => navigate('/path')} className="bg-secondary hover:bg-secondary/90 text-white rounded-2xl px-8 py-6 text-lg font-bold bouncy-button">
              Start Learning
            </Button>
            <Button variant="outline" className="rounded-2xl px-8 py-6 text-lg font-bold border-2 border-slate-200 text-slate-600 bouncy-button">
              Change Avatar (100 🪙)
            </Button>
          </div>
        </div>
        <div className="w-64 h-64 relative flex items-center justify-center">
          <TeacherSunny className="w-full h-full" />
          <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-lg border border-slate-100">
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-500" />
              <span className="font-black text-slate-800">#4 Rank</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-3xl border-none shadow-sm overflow-hidden group">
          <CardHeader className="bg-sky p-6">
            <CardTitle className="text-white flex items-center gap-2">
              <BookOpen className="h-6 w-6" />
              Last Lesson
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-bold text-xl text-slate-800">Animals: Farm Friends</h3>
            <p className="text-slate-500 text-sm">You learned about cows, ducks, and pigs!</p>
            <Button 
              onClick={() => onStartLesson(MOCK_LESSONS[1])}
              variant="ghost" 
              className="w-full justify-between font-bold text-sky hover:bg-sky/10 group-hover:translate-x-1 transition-transform"
            >
              Continue Lesson <ChevronRight />
            </Button>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm overflow-hidden group">
          <CardHeader className="bg-accent p-6">
            <CardTitle className="text-white flex items-center gap-2">
              <Gamepad2 className="h-6 w-6" />
              Fun Game
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-bold text-xl text-slate-800">Word Matcher</h3>
            <p className="text-slate-500 text-sm">Match the pictures with the correct words.</p>
            <Button onClick={() => navigate('/games')} variant="ghost" className="w-full justify-between font-bold text-accent hover:bg-accent/10 group-hover:translate-x-1 transition-transform">
              Play Now <ChevronRight />
            </Button>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm overflow-hidden group">
          <CardHeader className="bg-secondary p-6">
            <CardTitle className="text-white flex items-center gap-2">
              <Trophy className="h-6 w-6" />
              Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-3">
              {[
                { name: 'Emma', stars: 1540, rank: 1 },
                { name: 'Liam', stars: 1420, rank: 2 },
                { name: 'Sophia', stars: 1380, rank: 3 },
              ].map((top, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-400">#{top.rank}</span>
                    <span className="font-bold text-slate-700">{top.name}</span>
                  </div>
                  <span className="font-bold text-yellow-600">{top.stars} ⭐</span>
                </div>
              ))}
            </div>
            <Button onClick={() => navigate('/leaderboard')} variant="ghost" className="w-full justify-between font-bold text-secondary hover:bg-secondary/10 group-hover:translate-x-1 transition-transform">
              View All <ChevronRight />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
