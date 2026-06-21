import { TabType, User } from '../types';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  user?: User;
  onLogout?: () => void;
}

export default function Navigation({ activeTab, onTabChange, user, onLogout }: NavigationProps) {
  const tabs = [
    { id: 'feed', label: '피드', icon: '🏠' },
    { id: 'upload', label: '인증하기', icon: '📸' },
    { id: 'leaderboard', label: '랭킹', icon: '🏆' },
    { id: 'profile', label: '마이페이지', icon: '👤' },
  ] as const;

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-[260px] bg-gradient-to-br from-[#0C4A6E] to-[#075985] text-white p-8 justify-between shrink-0 h-full overflow-y-auto z-10 shadow-2xl">
        <div>
          <div className="flex justify-between items-start mb-8">
            <h1 className="text-2xl font-black tracking-tight uppercase">🌊 해양구조대</h1>
          </div>
          
          {user && (
            <div className="p-4 bg-white/10 rounded-2xl mb-8 border border-white/5 backdrop-blur-sm relative group">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{user.avatar}</span>
                <div>
                  <div className="font-bold">{user.name}</div>
                  <div className="text-xs text-sky-200">Lv.{Math.floor(user.score / 5) + 1} 구조대원</div>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-xs font-bold">
                <span>점수: {user.score}</span>
                <span>순위: {user.rank || 1}위</span>
              </div>
              {onLogout && (
                <button 
                  onClick={onLogout}
                  className="absolute top-2 right-2 text-xs bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded transition-colors"
                >
                  로그아웃
                </button>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2">
            {tabs.map(({ id, label, icon }) => (
               <button
                key={id}
                onClick={() => onTabChange(id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                  activeTab === id 
                    ? 'bg-white text-[#0C4A6E] font-bold shadow-lg' 
                    : 'hover:bg-white/10 font-medium text-sky-100 hover:text-white'
                }`}
              >
                <span className="text-xl">{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="text-[10px] text-sky-300 opacity-60 font-semibold tracking-wider">
          Ocean Rescue Team © 2026
        </div>
      </nav>

      {/* Mobile Bottom Bar & Header */}
      <div className="md:hidden flex flex-col w-full shrink-0">
        <header className="bg-gradient-to-r from-[#0C4A6E] to-[#075985] p-4 text-white shadow-xl z-20 flex justify-between items-center relative">
           <h1 className="text-xl font-black tracking-tight uppercase">🌊 해양구조대</h1>
           {user && (
             <div className="flex items-center gap-2 text-sm font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
               <span>{user.avatar}</span>
               <span>{user.score} pts</span>
               {onLogout && (
                 <button onClick={onLogout} className="ml-2 text-[10px] bg-red-400/20 px-2 py-0.5 rounded text-white active:bg-red-400/40">나가기</button>
               )}
             </div>
           )}
        </header>

        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pt-2 pb-6 z-50 flex justify-around px-2 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)]">
          {tabs.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex flex-col items-center p-2 rounded-xl min-w-[64px] ${
                activeTab === id 
                  ? 'text-[#0C4A6E] font-bold' 
                  : 'text-slate-400 font-medium hover:text-slate-600'
              }`}
            >
              <span className="text-xl mb-1">{icon}</span>
              <span className="text-[10px]">{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
