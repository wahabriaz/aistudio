
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Topic {
  id: string;
  title: string;
  phase: number;
  day: number;
  description: string;
  isUnlocked: boolean;
  isCompleted: boolean;
}

export interface Phase {
  id: number;
  title: string;
  topics: Topic[];
}

export interface UserProgress {
  currentTopicId: string;
  unlockedTopicIds: string[];
  completedTopicIds: string[];
  lastPasswordUsed: boolean;
}
