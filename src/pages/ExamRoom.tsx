import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getExam, startExamSession, submitExamSession, createMockExam } from '../services';
import { auth } from '../firebase';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const ExamRoom = () => {
  const navigate = useNavigate();
  const [exam, setExam] = useState<any>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [time, setTime] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize mock exam for testing
    createMockExam().then(() => {
      loadExam("mock-exam-1");
    });
  }, []);

  const loadExam = async (examId: string) => {
    setLoading(true);
    const examData = await getExam(examId);
    if (examData) {
      setExam(examData);
      setTime((examData as any).duration || 300);
      
      if (auth.currentUser) {
        const sid = await startExamSession(examId, auth.currentUser.uid);
        setSessionId(sid);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!exam || submitted) return;

    const t = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          clearInterval(t);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(t);
  }, [exam, submitted]);

  useEffect(() => {
    if (!exam || submitted) return;

    const handleBlur = () => {
      alert("⚠️ Do not switch tabs! This is a monitored exam.");
      // Optional: You could log this event to Firestore to flag cheating
    };

    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [exam, submitted]);

  const submitExam = async () => {
    if (submitted || !sessionId) return;
    setSubmitted(true);
    await submitExamSession(sessionId, answers);
  };

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading Exam Room...</div>;
  }

  if (!exam) {
    return <div className="p-8 text-center text-slate-500">Exam not found.</div>;
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-6 mt-12">
        <Card className="rounded-3xl border-none shadow-sm bg-white text-center p-8">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">Exam Submitted!</h2>
          <p className="text-slate-500 mb-8">Your answers have been recorded successfully.</p>
          <Button onClick={() => navigate('/dashboard')} className="bg-sky hover:bg-sky/90 text-white rounded-xl font-bold h-12 px-8">
            Return to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-4 z-10">
        <div>
          <h1 className="text-2xl font-black text-slate-800">{exam.title}</h1>
          <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
            <AlertTriangle className="w-4 h-4 text-amber-500" /> Monitored Session
          </p>
        </div>
        <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold text-xl ${time < 60 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-700'}`}>
          <Clock className="w-6 h-6" />
          {formatTime(time)}
        </div>
      </div>

      <div className="space-y-6">
        {exam.questions?.map((q: any, index: number) => (
          <Card key={q.id} className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100">
              <CardTitle className="text-lg font-bold text-slate-800">
                Question {index + 1}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-xl font-medium text-slate-800 mb-6">{q.text}</p>
              <div className="space-y-3">
                {q.options?.map((opt: string) => (
                  <label 
                    key={opt} 
                    className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${answers[q.id] === opt ? 'border-sky bg-sky/5' : 'border-slate-100 hover:border-sky/30 hover:bg-slate-50'}`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={() => handleAnswer(q.id, opt)}
                      className="w-5 h-5 text-sky border-slate-300 focus:ring-sky mr-4"
                    />
                    <span className="font-medium text-slate-700">{opt}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={submitExam} className="bg-sky hover:bg-sky/90 text-white rounded-xl font-bold h-14 px-10 text-lg bouncy-button">
          Submit Exam
        </Button>
      </div>
    </div>
  );
};
