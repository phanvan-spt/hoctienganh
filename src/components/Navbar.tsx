import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BookOpen, 
  Gamepad2, 
  Mic2, 
  MessageSquare, 
  GraduationCap, 
  Trophy, 
  Star, 
  Coins,
  Menu,
  X,
  Home as HomeIcon,
  ClipboardList,
  Timer
} from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

export const navItems = [
  { id: 'home', path: '/dashboard', label: 'Home', icon: HomeIcon, color: 'bg-sky' },
  { id: 'path', path: '/path', label: 'Learning Path', icon: Star, color: 'bg-yellow-400' },
  { id: 'teacher', path: '/teacher', label: 'Teacher Dashboard', icon: GraduationCap, color: 'bg-indigo-500' },
  { id: 'assignments', path: '/assignments', label: 'Assignments', icon: ClipboardList, color: 'bg-teal-500' },
  { id: 'exam', path: '/exam', label: 'Exam Room', icon: Timer, color: 'bg-red-500' },
  { id: 'lessons', path: '/lesson', label: 'Lessons', icon: BookOpen, color: 'bg-secondary' },
  { id: 'games', path: '/games', label: 'Games', icon: Gamepad2, color: 'bg-accent' },
  { id: 'speaking', path: '/speaking', label: 'Speaking', icon: Mic2, color: 'bg-primary' },
  { id: 'chat', path: '/chat', label: 'Chat', icon: MessageSquare, color: 'bg-purple-500' },
  { id: 'mock-tests', path: '/mock-tests', label: 'Mock Tests', icon: GraduationCap, color: 'bg-pink-500' },
  { id: 'leaderboard', path: '/leaderboard', label: 'Leaderboard', icon: Trophy, color: 'bg-yellow-500' },
];

export const Navbar = ({ user }: { user: any }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl">
            <GraduationCap className="h-6 w-6 text-slate-900" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 hidden sm:block">Starters Adventure</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-slate-700">{user.stars}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
            <Coins className="h-5 w-5 text-amber-500 fill-amber-500" />
            <span className="font-bold text-slate-700">{user.coins}</span>
          </div>
          <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <nav className={`
        fixed inset-0 z-30 bg-white transform transition-transform duration-300 ease-in-out
        sm:relative sm:translate-x-0 sm:w-64 sm:border-r sm:block
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (location.pathname === '/' && item.path === '/dashboard');
            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold transition-all bouncy-button
                  ${isActive
                    ? `${item.color} text-white shadow-lg scale-105` 
                    : 'text-slate-500 hover:bg-slate-100'}
                `}
              >
                <item.icon className="h-6 w-6" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
        
        <div className="absolute bottom-8 left-6 right-6">
          <div className="bg-slate-100 p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Level Progress</span>
              <span className="text-xs font-bold text-sky">{user.progress}%</span>
            </div>
            <Progress value={user.progress} className="h-2 bg-slate-200" />
          </div>
        </div>
      </nav>
    </>
  );
};
