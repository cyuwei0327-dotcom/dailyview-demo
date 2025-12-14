export interface UserStats {
  level: number;
  title: string;
  readCount: number;
  monthlyGoal: number;
  streakDays: number; // Added for Feature 8
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
}

export interface NewsArticle {
  id: string;
  type: 'news';
  category: string;
  title: string;
  summary: string;
  imageUrl: string;
  date: string;
  readTime: number; // minutes
}

export interface TrendBattle {
  id: string;
  type: 'battle';
  question: string;
  optionA: string;
  optionB: string;
  statsA: number; // percentage
  statsB: number; // percentage
  totalVotes: number;
  imageUrl?: string; // Background image for the battle card
}

export interface MemeTrend {
  id: string;
  type: 'meme';
  title: string;
  imageUrl?: string; // Fallback or chart visual
  imageA?: string; // Image for Left side (e.g. Bubble Tea)
  imageB?: string; // Image for Right side (e.g. Coffee)
  description: string;
  viralityScore: number;
}

export interface QuickQuiz {
  id: string;
  type: 'quiz';
  question: string;
  options: string[];
  totalAnswered: number;
}

export type FeedItem = NewsArticle | TrendBattle | MemeTrend | QuickQuiz;

export type OverlayType = 'none' | 'monthly' | 'yearly';