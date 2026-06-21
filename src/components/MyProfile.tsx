import { User, Post } from '../types';
import { motion } from 'motion/react';
import { BADGES } from '../data';

interface MyProfileProps {
  user: User;
  posts: Post[];
}

export default function MyProfile({ user, posts }: MyProfileProps) {
  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 bg-white p-6 md:p-8 rounded-3xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-slate-100 text-center flex flex-col items-center">
          <div className="text-6xl mb-4 p-4 bg-sky-50 rounded-full inline-block shadow-inner ring-4 ring-sky-100 mix-blend-multiply">{user.avatar}</div>
          <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
          <p className="text-[#10B981] font-bold text-sm mb-6 uppercase tracking-widest mt-1">Ocean Protector</p>
          
          <div className="grid grid-cols-2 gap-4 text-left w-full">
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Total Rescues</div>
              <div className="text-xl md:text-2xl font-bold text-slate-700">{user.score}</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">World Rank</div>
              <div className="text-xl md:text-2xl font-bold text-sky-600">#{user.rank || 1}</div>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2 bg-white p-6 md:p-8 rounded-3xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-slate-100">
          <h3 className="text-xl font-bold mb-6 text-slate-800">획득한 뱃지</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BADGES.map((badge, idx) => {
              const isUnlocked = user.score >= badge.minScore;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={badge.id}
                  className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                    isUnlocked 
                      ? 'border-emerald-100 bg-emerald-50 opacity-100' 
                      : 'border-slate-100 bg-slate-50 opacity-40 grayscale'
                  }`}
                >
                  <div className="text-3xl drop-shadow-sm">{badge.icon}</div>
                  <div className="flex flex-col">
                    <div className={`text-sm font-bold ${isUnlocked ? 'text-emerald-900' : 'text-slate-500'}`}>
                      {badge.name}
                    </div>
                    {!isUnlocked && (
                      <div className="text-[10px] text-slate-400 font-medium">
                        {badge.minScore}회 필요
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800">나의 구조 기록</h3>
          <span className="text-sm text-slate-500 font-medium">{posts.length}건</span>
        </div>
        
        {posts.length === 0 ? (
          <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
            <div className="text-4xl mb-4">🌊</div>
            <p className="font-medium">아직 구조 기록이 없습니다.</p>
            <p className="text-sm mt-1">인증하기 탭에서 첫 구조 기록을 남겨보세요!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {posts.map((post, idx) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                key={post.id}
                className="rounded-[20px] bg-slate-50/50 border border-slate-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-video w-full overflow-hidden shrink-0">
                  <div className="absolute top-2 left-2 bg-white/90 px-2 py-0.5 rounded-full text-[10px] font-bold text-sky-900 z-10 shadow-sm">
                    📍 {post.location}
                  </div>
                  <img 
                    src={post.imageUrl}
                    alt="구조 사진"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{post.id.startsWith('new') ? '바다를 깨끗하게 청소했습니다!' : '오늘 산책하다 수거했습니다!'}</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-[10px] font-medium text-slate-400">
                      {new Date(post.timestamp).toLocaleDateString()} {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded font-bold">+1 구조 완료</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
