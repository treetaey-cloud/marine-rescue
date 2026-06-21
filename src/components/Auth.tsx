import { useState } from 'react';
import { motion } from 'motion/react';

interface AuthProps {
  onLogin: (username: string) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      onLogin(username.trim());
    }
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-br from-[#0C4A6E] to-[#075985] flex flex-col items-center justify-center p-4 font-sans overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="text-6xl drop-shadow-md">🌊</div>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight uppercase mb-2">해양구조대</h1>
        <p className="text-sky-200 text-sm font-medium mb-8">
          {isLogin ? '돌아오신 것을 환영합니다!' : '바다를 구하는 여정에 함께하세요!'}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="아이디" 
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-sky-200/50 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all font-medium"
            required
            autoComplete="off"
          />
          <input 
            type="password" 
            placeholder="비밀번호" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-sky-200/50 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all font-medium"
            required
          />
          <motion.button 
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 mt-2 bg-[#10B981] hover:bg-[#059669] text-white font-bold rounded-xl transition-colors shadow-lg"
          >
            {isLogin ? '로그인' : '회원가입 및 시작하기'}
          </motion.button>
        </form>

        <div className="mt-6 text-sm text-sky-200">
          {isLogin ? '아직 구조대원이 아니신가요?' : '이미 구조대원이신가요?'} {' '}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            type="button"
            className="font-bold text-white hover:underline ml-1"
          >
            {isLogin ? '회원가입' : '로그인'}
          </button>
        </div>
      </motion.div>
      
      <div className="absolute bottom-8 text-[10px] text-sky-300 opacity-60 font-semibold tracking-wider">
        Ocean Rescue Team © 2026
      </div>
    </div>
  );
}
