export interface Badge {
  id: string;
  name: string;
  icon: string;
  minScore: number;
}

export interface User {
  id: string;
  name: string;
  score: number;
  avatar: string;
  badges: string[];
  rank?: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  imageUrl: string;
  location: string;
  timestamp: string;
  trashCount: number;
}

export type TabType = 'feed' | 'upload' | 'leaderboard' | 'profile';
