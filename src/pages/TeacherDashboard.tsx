import React, { useEffect, useState } from 'react';
import { getLeaderboard, createAssignment, analyzeStudent } from '../services';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Download, Sparkles, BookOpen, Users, Trophy, PlusCircle, ClipboardList, BarChart3, X, Activity } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { auth } from '../firebase';
import * as XLSX from 'xlsx';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { getMonitoringStats } from '../services';

const StudentList = ({ students, loading, exportExcel, onAnalyzeStudent }: any) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h3 className="text-2xl font-black text-slate-800">Student Roster</h3>
      <Button onClick={exportExcel} variant="outline" className="rounded-xl font-bold border-2">
        <Download className="w-4 h-4 mr-2" /> Export Excel
      </Button>
    </div>
    
    <Card className="rounded-3xl border-none shadow-sm bg-slate-50 overflow-hidden">
      <CardContent className="p-0">
        {loading ? (
          <div className="p-8 text-center text-slate-500 font-medium">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="p-8 text-center text-slate-500 font-medium">No students found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-500 text-sm uppercase tracking-wider">
                  <th className="p-4 font-bold">Student</th>
                  <th className="p-4 font-bold">Score</th>
                  <th className="p-4 font-bold">Progress</th>
                  <th className="p-4 font-bold">Lessons</th>
                  <th className="p-4 font-bold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 bg-white">
                {students.map((student: any) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} />
                          <AvatarFallback>{student.name?.[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold text-slate-800">{student.name || 'Unknown'}</p>
                          <p className="text-xs text-slate-500">ID: {student.id.slice(0, 6)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-bold text-yellow-600">{student.score || 0} ⭐</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-slate-100 rounded-full h-2.5 max-w-[100px]">
                          <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${student.progress || 0}%` }}></div>
                        </div>
                        <span className="text-sm font-bold text-slate-600">{student.progress || 0}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                        {student.lessonsCompleted || 0} completed
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button 
                        onClick={() => onAnalyzeStudent(student)} 
                        variant="outline" 
                        size="sm"
                        className="rounded-xl font-bold border-2 border-purple-200 text-purple-600 hover:bg-purple-50"
                      >
                        <Sparkles className="w-4 h-4 mr-1" /> Analyze
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  </div>
);

const Assignments = () => {
  const [lesson, setLesson] = useState("");
  const [type, setType] = useState("quiz");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const assign = async () => {
    if (!auth.currentUser) {
      alert("Please log in to create assignments.");
      return;
    }
    if (!lesson.trim()) {
      alert("Please enter a Lesson ID.");
      return;
    }
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7); // Due in 7 days
    
    await createAssignment(
      auth.currentUser.uid, 
      lesson, 
      type, 
      [question], 
      [answer], 
      dueDate
    );
    alert(`✅ Assigned "${lesson}" successfully!`);
    setLesson("");
    setQuestion("");
    setAnswer("");
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-black text-slate-800">📚 Assign Lesson</h3>
      <Card className="bg-slate-50 border-none shadow-sm rounded-3xl">
        <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="bg-sky/10 p-4 rounded-full">
            <BookOpen className="w-10 h-10 text-sky" />
          </div>
          <div>
            <h4 className="font-bold text-xl text-slate-800">Create New Assignment</h4>
            <p className="text-slate-500 max-w-sm mx-auto mt-2">Assign a new lesson to all your students. They will see it on their dashboard.</p>
          </div>
          
          <div className="flex flex-col w-full max-w-md space-y-4 mt-4">
            <input
              type="text"
              placeholder="Lesson ID (e.g. Unit1)"
              value={lesson}
              onChange={e => setLesson(e.target.value)}
              className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent"
            />
            
            <select 
              value={type} 
              onChange={e => setType(e.target.value)}
              className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent"
            >
              <option value="quiz">Quiz</option>
              <option value="speaking">Speaking</option>
            </select>

            <input
              type="text"
              placeholder={type === 'quiz' ? "Question (e.g. Hello means?)" : "Prompt (e.g. Say 'Hello')"}
              value={question}
              onChange={e => setQuestion(e.target.value)}
              className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent"
            />

            <input
              type="text"
              placeholder={type === 'quiz' ? "Correct Answer (e.g. Greeting)" : "Expected Text (e.g. Hello)"}
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent"
            />

            <Button onClick={assign} className="bg-sky hover:bg-sky/90 text-white rounded-xl font-bold bouncy-button w-full">
              <PlusCircle className="w-4 h-4 mr-2" /> Assign to Class
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const LeaderboardTab = ({ students }: any) => (
  <div className="space-y-6">
    <h3 className="text-2xl font-black text-slate-800">Class Performance</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="rounded-3xl border-none shadow-sm bg-slate-50">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="bg-blue-100 p-4 rounded-2xl">
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Students</p>
            <p className="text-3xl font-black text-slate-800">{students.length}</p>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-none shadow-sm bg-slate-50">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="bg-yellow-100 p-4 rounded-2xl">
            <Trophy className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Top Score</p>
            <p className="text-3xl font-black text-slate-800">{students[0]?.score || 0}</p>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-none shadow-sm bg-slate-50">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="bg-green-100 p-4 rounded-2xl">
            <BookOpen className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Avg Progress</p>
            <p className="text-3xl font-black text-slate-800">
              {students.length ? Math.round(students.reduce((acc: number, s: any) => acc + (s.progress || 0), 0) / students.length) : 0}%
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const Analytics = ({ aiInsight, analyzing, generateAIInsights }: any) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h3 className="text-2xl font-black text-slate-800">AI Analytics</h3>
      <Button onClick={generateAIInsights} disabled={analyzing} className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold bouncy-button">
        <Sparkles className="w-4 h-4 mr-2" /> {analyzing ? 'Analyzing...' : 'Generate Insights'}
      </Button>
    </div>
    
    {aiInsight ? (
      <Card className="bg-purple-50 border-purple-100 shadow-sm rounded-3xl overflow-hidden">
        <CardHeader className="bg-purple-100/50 pb-4">
          <CardTitle className="text-purple-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> AI Class Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="prose prose-purple max-w-none whitespace-pre-wrap text-slate-700">
            {aiInsight}
          </div>
        </CardContent>
      </Card>
    ) : (
      <div className="text-center py-16 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
        <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500 font-medium text-lg">Click "Generate Insights" to let AI analyze your class data.</p>
      </div>
    )}
  </div>
);

const Monitoring = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const data = await getMonitoringStats();
      setStats(data);
      setLoading(false);
    };
    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="p-8 text-center text-slate-500">Loading monitoring data...</div>;

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE'];

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-black text-slate-800 flex items-center gap-2">
        <Activity className="w-6 h-6 text-green-500" /> System Monitoring
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-3xl border-none shadow-sm bg-green-50">
          <CardContent className="p-6">
            <p className="text-sm font-bold text-green-600 uppercase tracking-wider">Students Online</p>
            <div className="flex items-baseline gap-2 mt-2">
              <p className="text-4xl font-black text-green-700">{stats.onlineCount}</p>
              <span className="text-green-500 animate-pulse">● Live</span>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-blue-50">
          <CardContent className="p-6">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">Completion Rate</p>
            <p className="text-4xl font-black text-blue-700 mt-2">{stats.completionRate}%</p>
            <div className="w-full bg-blue-200 rounded-full h-2 mt-4">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${stats.completionRate}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-purple-50">
          <CardContent className="p-6">
            <p className="text-sm font-bold text-purple-600 uppercase tracking-wider">Active Lessons</p>
            <p className="text-4xl font-black text-purple-700 mt-2">{stats.popularLessons.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="rounded-3xl border-none shadow-sm bg-white p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg font-bold text-slate-700">Popular Lessons</CardTitle>
          </CardHeader>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.popularLessons}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="count" fill="#8884d8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-white p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-lg font-bold text-slate-700">Completion Distribution</CardTitle>
          </CardHeader>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.popularLessons}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {stats.popularLessons.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const TeacherDashboard = () => {
  const [tab, setTab] = useState("students");
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  
  // Individual student analysis state
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [studentAnalysis, setStudentAnalysis] = useState<string | null>(null);
  const [analyzingStudent, setAnalyzingStudent] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    const data = await getLeaderboard();
    setStudents(data);
    setLoading(false);
  };

  const handleAnalyzeStudent = async (student: any) => {
    setSelectedStudent(student);
    setStudentAnalysis(null);
    setAnalyzingStudent(true);
    
    // Mock weak/strong data for demonstration since we don't have detailed results yet
    const studentData = {
      name: student.name,
      score: student.score,
      progress: student.progress,
      weak: student.score < 50 ? 'speaking' : 'listening',
      strong: student.score > 80 ? 'vocabulary' : 'reading'
    };

    const analysis = await analyzeStudent(studentData);
    setStudentAnalysis(analysis);
    setAnalyzingStudent(false);
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(students.map(s => ({
      Name: s.name || 'Unknown',
      Score: s.score || 0,
      Coins: s.coins || 0,
      Progress: `${s.progress || 0}%`,
      'Lessons Completed': s.lessonsCompleted || 0,
      'Assigned Lessons': (s.assignedLessons || []).join('; ')
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Students");
    XLSX.writeFile(wb, "student_report.xlsx");
  };

  const generateAIInsights = async () => {
    setAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const studentDataText = students.map(s => 
        `- ${s.name || 'Student'}: Score ${s.score || 0}, Progress ${s.progress || 0}%, Lessons Completed: ${s.lessonsCompleted || 0}`
      ).join('\n');

      const prompt = `You are an expert English teacher analyzing student performance data. 
Here is the current data for my class:
${studentDataText}

Please provide a brief, encouraging 3-paragraph summary:
1. Overall class performance and who is leading.
2. Students who might need more help (low progress/score) and what to focus on.
3. A quick tip for the next lesson.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setAiInsight(response.text);
    } catch (error) {
      console.error("AI Analysis failed:", error);
      setAiInsight("Sorry, AI analysis is currently unavailable.");
    }
    setAnalyzing(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[80vh] gap-6 max-w-7xl mx-auto">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-purple-600 text-white p-6 rounded-3xl shadow-lg flex flex-col gap-2 h-fit md:sticky md:top-6">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
          👩‍🏫 Teacher
        </h2>
        
        <button 
          onClick={() => setTab("students")}
          className={`text-left px-4 py-3 rounded-xl font-bold transition-colors ${tab === 'students' ? 'bg-white text-purple-600 shadow-sm' : 'hover:bg-purple-500'}`}
        >
          <Users className="w-5 h-5 inline-block mr-2" /> Students
        </button>
        <button 
          onClick={() => setTab("assign")}
          className={`text-left px-4 py-3 rounded-xl font-bold transition-colors ${tab === 'assign' ? 'bg-white text-purple-600 shadow-sm' : 'hover:bg-purple-500'}`}
        >
          <ClipboardList className="w-5 h-5 inline-block mr-2" /> Assign
        </button>
        <button 
          onClick={() => setTab("leader")}
          className={`text-left px-4 py-3 rounded-xl font-bold transition-colors ${tab === 'leader' ? 'bg-white text-purple-600 shadow-sm' : 'hover:bg-purple-500'}`}
        >
          <Trophy className="w-5 h-5 inline-block mr-2" /> Leaderboard
        </button>
        <button 
          onClick={() => setTab("analytics")}
          className={`text-left px-4 py-3 rounded-xl font-bold transition-colors ${tab === 'analytics' ? 'bg-white text-purple-600 shadow-sm' : 'hover:bg-purple-500'}`}
        >
          <BarChart3 className="w-5 h-5 inline-block mr-2" /> Analytics
        </button>
        <button 
          onClick={() => setTab("monitoring")}
          className={`text-left px-4 py-3 rounded-xl font-bold transition-colors ${tab === 'monitoring' ? 'bg-white text-purple-600 shadow-sm' : 'hover:bg-purple-500'}`}
        >
          <Activity className="w-5 h-5 inline-block mr-2" /> Monitoring
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 relative">
        {tab === "students" && <StudentList students={students} loading={loading} exportExcel={exportExcel} onAnalyzeStudent={handleAnalyzeStudent} />}
        {tab === "assign" && <Assignments />}
        {tab === "leader" && <LeaderboardTab students={students} />}
        {tab === "analytics" && <Analytics aiInsight={aiInsight} analyzing={analyzing} generateAIInsights={generateAIInsights} />}
        {tab === "monitoring" && <Monitoring />}
        
        {/* Student Analysis Modal Overlay */}
        {selectedStudent && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 rounded-3xl p-8 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                <Avatar className="h-10 w-10 border-2 border-purple-200 shadow-sm">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedStudent.name}`} />
                  <AvatarFallback>{selectedStudent.name?.[0]}</AvatarFallback>
                </Avatar>
                Analysis: {selectedStudent.name}
              </h3>
              <Button onClick={() => setSelectedStudent(null)} variant="ghost" className="rounded-full w-10 h-10 p-0">
                <X className="w-6 h-6 text-slate-500" />
              </Button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {analyzingStudent ? (
                <div className="flex flex-col items-center justify-center h-full text-purple-600 space-y-4">
                  <Sparkles className="w-12 h-12 animate-pulse" />
                  <p className="font-bold text-lg animate-pulse">AI is analyzing {selectedStudent.name}'s performance...</p>
                </div>
              ) : studentAnalysis ? (
                <div className="prose prose-purple max-w-none whitespace-pre-wrap text-slate-700 bg-purple-50 p-6 rounded-2xl border border-purple-100">
                  {studentAnalysis}
                </div>
              ) : (
                <div className="text-center text-slate-500">Failed to load analysis.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
