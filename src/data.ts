import { Badge, Post, User } from './types';

export const BADGES: Badge[] = [
  { id: 'b1', name: '초보 구조대원', icon: '🐳', minScore: 1 },
  { id: 'b2', name: '바다거북의 은인', icon: '🐢', minScore: 5 },
  { id: 'b3', name: '푸른 바다의 수호자', icon: '🐬', minScore: 15 },
];

export const INITIAL_LEADERBOARD: User[] = [];

export const INITIAL_POSTS: Post[] = [];
