import React, { useEffect, useState } from 'react';
import { getAssignments, submitAssignment, gradeSpeaking } from '../services';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { BookOpen, Mic, CheckCircle2, PlayCircle } from 'lucide-react';
import { auth } from '../firebase';

export const StudentAssignments = () => {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAssignment, setActiveAssignment] = useState<any | null>(null);
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    setLoading(true);
    const data = await getAssignments();
    setAssignments(data);
    setLoading(false);
  };

  const submit = async () => {
    if (!auth.currentUser) {
      alert("Please log in to submit assignments.");
      return;
    }
    if (!answer.trim()) {
      alert("Please provide an answer.");
      return;
    }

    setSubmitting(true);
    let score = 0;
    let currentFeedback = "";

    if (activeAssignment.type === "quiz") {
      // Simple exact match grading for quiz
      const correctAnswer = activeAssignment.correctAnswers?.[0]?.toLowerCase();
      if (answer.toLowerCase() === correctAnswer) {
        score = 10;
        currentFeedback = "Correct! Great job! 🌟";
      } else {
        currentFeedback = `Oops! The correct answer was: ${activeAssignment.correctAnswers?.[0]}`;
      }
    } else if (activeAssignment.type === "speaking") {
      // AI grading for speaking
      const result = await gradeSpeaking(answer);
      score = result.score;
      currentFeedback = result.feedback;
    }

    await submitAssignment(auth.currentUser.uid, activeAssignment.id, [answer], score);
    
    setFeedback(currentFeedback);
    setSubmitting(false);
  };

  const closeAssignment = () => {
    setActiveAssignment(null);
    setAnswer("");
    setFeedback(null);
  };

  if (activeAssignment) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 p-6">
        <Button onClick={closeAssignment} variant="ghost" className="mb-4">
          ← Back to Assignments
        </Button>
        
        <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-sky/10 border-b border-sky/20 pb-6">
            <div className="flex items-center gap-3 mb-2">
              {activeAssignment.type === 'speaking' ? (
                <div className="bg-purple-500 p-2 rounded-xl"><Mic className="w-6 h-6 text-white" /></div>
              ) : (
                <div className="bg-sky p-2 rounded-xl"><BookOpen className="w-6 h-6 text-white" /></div>
              )}
              <CardTitle className="text-2xl font-black text-slate-800">
                {activeAssignment.lessonId}
              </CardTitle>
            </div>
            <Badge variant="outline" className="bg-white border-sky/30 text-sky font-bold">
              {activeAssignment.type.toUpperCase()}
            </Badge>
          </CardHeader>
          
          <CardContent className="p-8 space-y-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Question / Prompt</h4>
              <p className="text-xl font-medium text-slate-800">
                {activeAssignment.questions?.[0] || "No question provided."}
              </p>
            </div>

            {!feedback ? (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Your Answer</h4>
                {activeAssignment.type === 'speaking' ? (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 italic">Note: In a real app, this would use the microphone. For now, type what you would say.</p>
                    <textarea
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="Type your spoken answer here..."
                      className="w-full h-32 rounded-xl border border-slate-300 p-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                ) : (
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full h-12 rounded-xl border border-slate-300 px-4 focus:outline-none focus:ring-2 focus:ring-sky"
                  />
                )}
                
                <Button 
                  onClick={submit} 
                  disabled={submitting}
                  className={`w-full h-12 rounded-xl font-bold text-lg text-white bouncy-button ${activeAssignment.type === 'speaking' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-sky hover:bg-sky/90'}`}
                >
                  {submitting ? 'Submitting...' : 'Submit Answer'}
                </Button>
              </div>
            ) : (
              <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center space-y-4">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-green-800 mb-2">Assignment Complete!</h4>
                  <p className="text-green-700 whitespace-pre-wrap">{feedback}</p>
                </div>
                <Button onClick={closeAssignment} className="bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold mt-4">
                  Return to Dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6">
      <div className="flex items-center gap-4 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="bg-sky/10 p-4 rounded-2xl">
          <BookOpen className="w-8 h-8 text-sky" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-800">My Assignments</h1>
          <p className="text-slate-500 mt-1">Complete your tasks to earn stars! ⭐</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center p-12 text-slate-500 font-medium">Loading assignments...</div>
      ) : assignments.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-3xl border border-slate-100 text-slate-500 font-medium">
          No assignments yet. Check back later!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assignments.map((assignment) => (
            <Card key={assignment.id} className="rounded-3xl border-none shadow-sm bg-white hover:shadow-md transition-shadow cursor-pointer group" onClick={() => setActiveAssignment(assignment)}>
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {assignment.type === 'speaking' ? (
                    <div className="bg-purple-100 p-3 rounded-xl group-hover:bg-purple-200 transition-colors">
                      <Mic className="w-6 h-6 text-purple-600" />
                    </div>
                  ) : (
                    <div className="bg-sky/10 p-3 rounded-xl group-hover:bg-sky/20 transition-colors">
                      <BookOpen className="w-6 h-6 text-sky" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-lg text-slate-800">{assignment.lessonId}</h3>
                    <Badge variant="outline" className="mt-1 text-[10px] uppercase tracking-wider">
                      {assignment.type}
                    </Badge>
                  </div>
                </div>
                <PlayCircle className="w-8 h-8 text-slate-300 group-hover:text-sky transition-colors" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
