import { User } from '../types';
import { motion } from 'motion/react';

interface LeaderboardProps {
  users: User[];
  currentUserId: string;
}

export default function Leaderboard({ users, currentUserId }: LeaderboardProps) {
  const sortedUsers = [...users].sort((a, b) => b.score - a.score);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-6">🏆 구조대 명예의 전당</h2>
      
      <div className="bg-white rounded-3xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden">
        <div className="flex items-center p-4 border-b border-slate-200 font-bold bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
          <div className="w-16 text-center">순위</div>
          <div className="flex-1 pl-4">멤버</div>
          <div className="w-24 text-right pr-4">구조 점수</div>
        </div>
        
        <div className="flex flex-col">
          {sortedUsers.map((user, idx) => {
            const isMe = user.id === currentUserId;
            const rank = idx + 1;
            const isTop3 = rank <= 3;
            
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                key={user.id}
                className={`flex items-center p-4 ${
                  rank === 1 ? 'bg-[#FEF3C7]' : ''
                } ${rank !== 1 && idx !== sortedUsers.length -1 ? 'border-b border-slate-100' : ''}`}
              >
                <div className={`w-16 text-center font-black ${isTop3 ? 'text-amber-500' : 'text-slate-400'}`}>
                  {rank}
                </div>
                
                <div className="flex-1 flex items-center gap-3 pl-4">
                  <span className="text-2xl drop-shadow-sm">{user.avatar}</span>
                  <span className={`font-bold ${isMe ? 'text-sky-700' : 'text-slate-700'}`}>
                    {user.name} {isMe && '(나)'}
                  </span>
                </div>
                
                <div className="w-24 text-right font-mono font-bold text-slate-700 pr-4">
                  {user.score}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
