export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  currentPath: string;
  cycleData: {
    lastPeriod: Date | null;
    cycleLength: number;
    periodLength: number;
  };
  onboardingComplete: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'mind' | 'body' | 'study' | 'money' | 'confidence';
  path: string;
  startDate: Date;
  endDate: Date;
  completed: boolean;
  progress: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  category: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high';
  streak: number;
}

export interface MoodEntry {
  id: string;
  date: Date;
  mood: 'amazing' | 'good' | 'okay' | 'low' | 'tough';
  energy: number; // 1-5
  symptoms: string[];
  notes?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'samanta';
  timestamp: Date;
}

export type GlowPath = 
  | 'mental-reset'
  | 'confidence-build' 
  | 'body-boost' 
  | 'balance-mood' 
  | 'that-girl';