import { db } from "../firebase";
import { doc, getDoc, setDoc, collection, getDocs, addDoc, updateDoc, arrayUnion, query, where, Timestamp } from "firebase/firestore";

// STUDENTS
export const saveScore = async (userId: string, name: string, score: number, coins: number, progress: number, lessonsCompleted: string[]) => {
  try {
    await setDoc(doc(db, "students", userId), {
      name: name,
      score: score,
      coins: coins,
      progress: progress,
      lessonsCompleted: lessonsCompleted,
      lastActive: new Date(),
      updatedAt: new Date()
    }, { merge: true });
    
    // Track lesson completion for monitoring
    await trackLessonCompletion('unit-1'); // Example
  } catch (error) {
    console.error("Error saving score:", error);
  }
};

export const trackActivity = async (userId: string) => {
  try {
    await updateDoc(doc(db, "students", userId), {
      lastActive: new Date()
    });
  } catch (error) {
    // Silent fail if student doc doesn't exist yet
  }
};

export const getOnlineStudentsCount = async () => {
  try {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const q = query(collection(db, "students"), where("lastActive", ">=", fiveMinutesAgo));
    const snapshot = await getDocs(q);
    return snapshot.size;
  } catch (error) {
    console.error("Error getting online students:", error);
    return 0;
  }
};

const trackLessonCompletion = async (lessonId: string) => {
  try {
    const statsRef = doc(db, "monitoring", "lessonStats");
    const statsDoc = await getDoc(statsRef);
    
    if (statsDoc.exists()) {
      const data = statsDoc.data();
      const currentCount = data[lessonId] || 0;
      await updateDoc(statsRef, {
        [lessonId]: currentCount + 1,
        totalCompletions: (data.totalCompletions || 0) + 1
      });
    } else {
      await setDoc(statsRef, {
        [lessonId]: 1,
        totalCompletions: 1
      });
    }
  } catch (error) {
    console.error("Error tracking lesson completion:", error);
  }
};

export const getMonitoringStats = async () => {
  try {
    const statsDoc = await getDoc(doc(db, "monitoring", "lessonStats"));
    const students = await getLeaderboard();
    
    const lessonData = statsDoc.exists() ? statsDoc.data() : {};
    const totalStudents = students.length;
    
    // Calculate completion rate
    const avgProgress = totalStudents > 0 
      ? students.reduce((acc, s) => acc + (s.progress || 0), 0) / totalStudents 
      : 0;

    return {
      onlineCount: await getOnlineStudentsCount(),
      popularLessons: Object.entries(lessonData)
        .filter(([key]) => key !== 'totalCompletions')
        .map(([name, count]) => ({ name, count: count as number }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5),
      completionRate: Math.round(avgProgress)
    };
  } catch (error) {
    console.error("Error getting monitoring stats:", error);
    return { onlineCount: 0, popularLessons: [], completionRate: 0 };
  }
};

export const getScore = async (userId: string) => {
  const docSnap = await getDoc(doc(db, "students", userId));
  return docSnap.exists() ? docSnap.data() : null;
};

export const getLeaderboard = async () => {
  const querySnapshot = await getDocs(collection(db, "students"));
  let arr: any[] = [];
  querySnapshot.forEach(doc => {
    arr.push({ id: doc.id, ...doc.data() });
  });
  return arr.sort((a, b) => (b.score || 0) - (a.score || 0));
};

// TEACHERS
export const saveTeacher = async (teacherId: string, name: string) => {
  try {
    await setDoc(doc(db, "teachers", teacherId), { name }, { merge: true });
  } catch (error) {
    console.error("Error saving teacher:", error);
  }
};

// ASSIGNMENTS
export const createAssignment = async (teacherId: string, lessonId: string, type: string, questions: string[], correctAnswers: string[], dueDate: Date) => {
  try {
    await addDoc(collection(db, "assignments"), {
      teacherId,
      lessonId,
      type,
      questions,
      correctAnswers,
      dueDate
    });
  } catch (error) {
    console.error("Error creating assignment:", error);
  }
};

export const getAssignments = async () => {
  const querySnapshot = await getDocs(collection(db, "assignments"));
  let arr: any[] = [];
  querySnapshot.forEach(doc => {
    arr.push({ id: doc.id, ...doc.data() });
  });
  return arr;
};

// SUBMISSIONS
export const submitAssignment = async (studentId: string, assignmentId: string, answers: string[], score: number) => {
  try {
    await addDoc(collection(db, "submissions"), {
      studentId,
      assignmentId,
      answers,
      score,
      submittedAt: new Date()
    });
  } catch (error) {
    console.error("Error submitting assignment:", error);
  }
};

export const getSubmissions = async (studentId: string) => {
  const querySnapshot = await getDocs(collection(db, "submissions"));
  let arr: any[] = [];
  querySnapshot.forEach(doc => {
    const data = doc.data();
    if (data.studentId === studentId) {
      arr.push({ id: doc.id, ...data });
    }
  });
  return arr;
};

import { GoogleGenAI } from '@google/genai';

export const gradeSpeaking = async (text: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Score this sentence (0-10): "${text}". Give feedback. Format your response as JSON: {"score": number, "feedback": "string"}`,
    });
    
    // Parse the JSON response
    const textResponse = response.text || "{}";
    const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { score: 0, feedback: "Could not parse AI response." };
  } catch (error) {
    console.error("Error grading speaking:", error);
    return { score: 0, feedback: "Error grading speaking." };
  }
};

export const analyzeStudent = async (studentData: any) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `Analyze this student:
${JSON.stringify(studentData)}

Give:
1. Strength
2. Weakness
3. Suggest lessons
4. Advice for teacher`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error analyzing student:", error);
    return "Sorry, AI analysis is currently unavailable.";
  }
};

// EXAMS
export const getExam = async (examId: string) => {
  const docSnap = await getDoc(doc(db, "exams", examId));
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

export const startExamSession = async (examId: string, studentId: string) => {
  try {
    const docRef = await addDoc(collection(db, "examSessions"), {
      examId,
      studentId,
      startTime: new Date(),
      answers: {},
      status: "in_progress"
    });
    return docRef.id;
  } catch (error) {
    console.error("Error starting exam session:", error);
    return null;
  }
};

export const submitExamSession = async (sessionId: string, answers: any) => {
  try {
    await setDoc(doc(db, "examSessions", sessionId), {
      answers,
      status: "submitted",
      submittedAt: new Date()
    }, { merge: true });
  } catch (error) {
    console.error("Error submitting exam:", error);
  }
};

export const createMockExam = async () => {
  try {
    await setDoc(doc(db, "exams", "mock-exam-1"), {
      title: "Cambridge Starters Mock Test",
      duration: 300, // 5 minutes
      questions: [
        { id: "q1", text: "What is the color of an apple?", options: ["Red", "Blue", "Black"], correct: "Red" },
        { id: "q2", text: "How many legs does a cat have?", options: ["2", "4", "6"], correct: "4" },
        { id: "q3", text: "Which animal says 'Moo'?", options: ["Dog", "Cow", "Cat"], correct: "Cow" }
      ]
    });
  } catch (error) {
    console.error("Error creating mock exam:", error);
  }
};
