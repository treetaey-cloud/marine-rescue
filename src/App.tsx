/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { TabType, User, Post } from './types';
import { INITIAL_LEADERBOARD, INITIAL_POSTS, BADGES } from './data';
import Navigation from './components/Navigation';
import Feed from './components/Feed';
import Upload from './components/Upload';
import Leaderboard from './components/Leaderboard';
import MyProfile from './components/MyProfile';
import Auth from './components/Auth';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [users, setUsers] = useState<User[]>(INITIAL_LEADERBOARD);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    const user = users.find(u => u.id === currentUserId);
    if (!user) return null;
    const sortedUsers = [...users].sort((a, b) => b.score - a.score);
    const rank = sortedUsers.findIndex(u => u.id === user.id) + 1;
    return { ...user, rank };
  }, [users, currentUserId]);

  const handleLogin = (username: string) => {
    const existingUser = users.find(u => u.name === username || u.id === username);
    if (existingUser) {
      setCurrentUserId(existingUser.id);
    } else {
      const newUser: User = {
        id: username,
        name: username,
        score: 0,
        avatar: '🐬',
        badges: [],
      };
      setUsers([...users, newUser]);
      setCurrentUserId(username);
    }
  };

  const handleLogout = () => {
    setCurrentUserId(null);
  };

  const handleUpload = (location: string, imageUrl: string) => {
    if (!currentUser) return;
    
    const newPost: Post = {
      id: `new-${Date.now()}`,
      userId: currentUser.id,
      username: currentUser.name,
      userAvatar: currentUser.avatar,
      imageUrl,
      location,
      timestamp: new Date().toISOString(),
      trashCount: 1,
    };
    setPosts([newPost, ...posts]);

    const newScore = currentUser.score + 1;
    const newBadges = BADGES.filter(b => b.minScore <= newScore).map(b => `${b.name} ${b.icon}`);

    setUsers(
      users.map(u => 
        u.id === currentUser.id 
          ? { ...u, score: newScore, badges: newBadges } 
          : u
      )
    );

    setActiveTab('feed');
  };

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="h-[100dvh] w-full bg-[#F0F9FF] flex flex-col md:flex-row overflow-hidden font-sans">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} user={currentUser} onLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto relative p-4 md:p-10 pb-24 md:pb-10">
        {activeTab === 'feed' && <Feed posts={posts} />}
        {activeTab === 'upload' && <Upload onUpload={handleUpload} />}
        {activeTab === 'leaderboard' && <Leaderboard users={users} currentUserId={currentUser.id} />}
        {activeTab === 'profile' && <MyProfile user={currentUser} posts={posts.filter(p => p.userId === currentUser.id)} />}
      </main>
    </div>
  );
}
