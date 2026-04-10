import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { 
  Gamepad2, 
  MessageSquare, 
  GraduationCap, 
  Trophy, 
  Star, 
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './components/ui/avatar';
import { AIChat } from './components/AIChat';
import { LessonPlayer } from './components/LessonPlayer';
import { Unit1Game } from './components/Game/Unit1Game';
import { MemoryGame } from './components/Game/MemoryGame';
import { SpeakingRoom } from './components/SpeakingRoom';
import { MockTest } from './components/MockTest';
import { Navbar } from './components/Navbar';
const Dashboard = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));
import { Path } from './pages/Path';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { StudentAssignments } from './pages/StudentAssignments';
import { ExamRoom } from './pages/ExamRoom';
import { Lesson as LessonPage } from './pages/Lesson';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Level, Lesson } from './types';
import { MOCK_LESSONS } from './data';
import { auth, db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { saveScore, getScore, getLeaderboard, trackActivity } from './services';

// Mock User State
const INITIAL_USER = {
  name: 'Student',
  level: 'Pre Starters' as Level,
  stars: 0,
  coins: 0,
  progress: 0,
  lessonsCompleted: [] as string[],
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Student',
  badges: ['Beginner'],
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const [user, setUser] = useState(INITIAL_USER);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [activeTest, setActiveTest] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Track activity for monitoring
        trackActivity(currentUser.uid);
        
        // Fetch existing user data if available
        try {
          const data = await getScore(currentUser.uid);
          if (data) {
            const userData = {
              ...INITIAL_USER,
              name: data.name || currentUser.email?.split('@')[0] || 'Student',
              stars: data.score || 0,
              coins: data.coins || 0,
              progress: data.progress || 0,
              lessonsCompleted: data.lessonsCompleted || [],
            };
            setUser(userData);
            localStorage.setItem("score", (data.score || 0).toString());
          } else {
            setUser(prev => ({ ...prev, name: currentUser.email?.split('@')[0] || 'Student' }));
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setUser(INITIAL_USER);
        localStorage.removeItem("score");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLessonComplete = async (stars: number) => {
    const newStars = user.stars + stars;
    const newCoins = user.coins + 50;
    const newProgress = Math.min(100, user.progress + 5);
    const lessonId = selectedLesson?.id || 'unit-1';
    const newLessonsCompleted = user.lessonsCompleted.includes(lessonId) 
      ? user.lessonsCompleted 
      : [...user.lessonsCompleted, lessonId];

    setUser(prev => ({
      ...prev,
      stars: newStars,
      coins: newCoins,
      progress: newProgress,
      lessonsCompleted: newLessonsCompleted
    }));
    setSelectedLesson(null);
    localStorage.setItem("score", newStars.toString());

    if (auth.currentUser) {
      await saveScore(auth.currentUser.uid, user.name, newStars, newCoins, newProgress, newLessonsCompleted);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/exam" element={<ExamRoom />} />
        
        <Route path="/*" element={
          <div className="flex flex-1 overflow-hidden flex-col sm:flex-row">
            <Navbar user={user} />
            
            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-6 sm:p-8">
              <Suspense fallback={
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky"></div>
                </div>
              }>
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard user={user} onStartLesson={(l) => setSelectedLesson(l)} />} />
                    <Route path="/path" element={
                      <Path 
                        level={user.level} 
                        completedLessons={user.lessonsCompleted} 
                        onStartLesson={(id) => {
                          const lesson = MOCK_LESSONS.find(l => l.id === id);
                          if (lesson) setSelectedLesson(lesson);
                        }} 
                      />
                    } />
                    <Route path="/teacher" element={<TeacherDashboard />} />
                    <Route path="/assignments" element={<StudentAssignments />} />
                    <Route path="/lesson" element={<LessonPage user={user} onStartLesson={(l) => setSelectedLesson(l)} />} />
                    <Route path="/games" element={<Games user={user} />} />
                    <Route path="/speaking" element={<SpeakingRoom />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/mock-tests" element={<MockTests onStartTest={(l) => setActiveTest(l)} />} />
                    <Route path="/leaderboard" element={<Leaderboard />} />
                  </Routes>
                </AnimatePresence>
              </Suspense>
            </main>
          </div>
        } />
      </Routes>

      <AIChat />

      {/* Lesson Player Overlay */}
      <AnimatePresence>
        {selectedLesson && selectedLesson.id === 'pre-starters-1' && (
          <Unit1Game 
            onClose={() => setSelectedLesson(null)} 
            onComplete={handleLessonComplete}
          />
        )}
        {selectedLesson && selectedLesson.id !== 'pre-starters-1' && (
          <LessonPlayer 
            lesson={selectedLesson} 
            onClose={() => setSelectedLesson(null)} 
            onComplete={handleLessonComplete}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeTest && (
          <MockTest 
            level={activeTest} 
            onClose={() => setActiveTest(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-Components ---

const Games = ({ user }: { user: any }) => {
  if (user.stars < 10) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="bg-slate-200 p-8 rounded-full">
          <Gamepad2 className="h-16 w-16 text-slate-400" />
        </div>
        <h2 className="text-3xl font-black text-slate-800">Games Locked 🔒</h2>
        <p className="text-slate-500 max-w-md">You need <span className="font-bold text-yellow-500">10 stars</span> to unlock the Game Room. Keep learning!</p>
        <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
          <span className="font-bold text-yellow-700">{user.stars} / 10</span>
        </div>
      </div>
    );
  }
  return <MemoryGame />;
};

const Chat = () => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
    <div className="bg-purple-500/10 p-8 rounded-full">
      <MessageSquare className="h-16 w-16 text-purple-500" />
    </div>
    <h2 className="text-3xl font-black text-slate-800">Chat with Sunny</h2>
    <p className="text-slate-500 max-w-md">Talk to Teacher Sunny about anything! 💬</p>
    <p className="text-xs text-slate-400">(Use the chat bubble in the corner!)</p>
  </div>
);

const MockTests = ({ onStartTest }: { onStartTest: (l: string) => void }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
    <div className="bg-pink-500/10 p-8 rounded-full">
      <GraduationCap className="h-16 w-16 text-pink-500" />
    </div>
    <h2 className="text-3xl font-black text-slate-800">Mock Tests</h2>
    <p className="text-slate-500 max-w-md">Practice for your Cambridge exams! 📝</p>
    <div className="flex gap-4">
      <Button onClick={() => onStartTest('Pre Starters')} className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl px-8 py-6 text-lg font-bold bouncy-button">
        Pre Starters
      </Button>
      <Button onClick={() => onStartTest('Starters')} className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl px-8 py-6 text-lg font-bold bouncy-button">
        Starters
      </Button>
    </div>
  </div>
);

const Leaderboard = () => {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const data = await getLeaderboard();
      setStudents(data);
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="bg-yellow-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
          <Trophy className="h-10 w-10 text-white" />
        </div>
        <h2 className="text-3xl font-black text-slate-800">Top Students</h2>
        <p className="text-slate-500">See who's leading the adventure! 🌟</p>
      </div>

      <div className="space-y-4">
        {students.length === 0 ? (
          <p className="text-center text-slate-500">Loading leaderboard...</p>
        ) : (
          students.map((student, i) => (
            <Card key={i} className={`rounded-3xl border-none shadow-sm ${auth.currentUser?.uid === student.id ? 'bg-primary/10 border-2 border-primary' : 'bg-white'}`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className={`w-8 text-center font-black text-xl ${i < 3 ? 'text-yellow-500' : 'text-slate-300'}`}>
                    {i + 1}
                  </span>
                  <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} />
                    <AvatarFallback>{student.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-slate-800">{student.name}</p>
                    <Badge variant="outline" className="text-[10px] h-4 px-1 border-slate-200">
                      {student.lessonsCompleted || 0} Lessons
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-black text-slate-700">{student.score || 0}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
