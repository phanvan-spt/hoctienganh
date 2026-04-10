export type Level = 'Pre Starters' | 'Starters';

export interface UserProgress {
  stars: number;
  coins: number;
  completedLessons: string[];
  scores: Record<string, number>;
}

export interface Lesson {
  id: string;
  topic: string;
  level: Level;
  title: string;
  description: string;
  vocabulary: VocabularyItem[];
  sentences: string[];
  quiz: QuizQuestion[];
  gameId?: string;
  speakingPrompt?: string;
  aiChatTopic?: string;
  aiIntro?: string;
  rewardBadge?: string;
}

export interface VocabularyItem {
  word: string;
  meaning: string;
  image: string;
  audio?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  type: 'multiple-choice' | 'matching' | 'listening';
  audioUrl?: string;
  imageUrl?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  translation?: string;
}
