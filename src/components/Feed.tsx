import { Post } from '../types';
import { motion } from 'motion/react';

interface FeedProps {
  posts: Post[];
}

export default function Feed({ posts }: FeedProps) {
  return (
    <div className="h-full flex flex-col gap-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-2">
        <h2 className="text-3xl font-extrabold text-slate-800">활동 피드</h2>
        <span className="text-sm text-slate-500 font-medium hidden sm:block">최근 24시간 동안 142건의 구조 완료</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pb-4">
        {posts.map((post, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={post.id} 
            className="rounded-[20px] bg-white overflow-hidden shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] flex flex-col h-[300px]"
          >
            <div className="h-40 relative shrink-0">
              <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-sky-900 z-10">
                📍 {post.location}
              </div>
              <div 
                className="w-full h-full"
                style={{
                  background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url('${post.imageUrl}') center/cover`
                }}
              />
            </div>
            
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sm shadow-inner">
                    {post.userAvatar}
                  </span>
                  <span className="font-bold text-sm text-slate-800">{post.username}</span>
                </div>
                <span className="text-[10px] text-slate-400">
                  {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              <p className="text-xs text-slate-600 line-clamp-2">
                {post.id.startsWith('new') ? '바다를 깨끗하게 청소했습니다!' : '오늘 아침 산책하다가 수거했습니다!'}
              </p>
              
              <div className="mt-3 flex justify-between items-center">
                <span className="text-xs font-bold text-emerald-600">+1 구조 완료</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md font-semibold">Verified</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
