import { useState } from 'react';
import { motion } from 'motion/react';

interface UploadProps {
  onUpload: (location: string, imageUrl: string) => void;
}

const MOCK_IMAGES = [
  'https://images.unsplash.com/photo-1595274457007-4221d60920f1?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1621451537084-482c73073e0f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1618453292459-53424b6dfadd?auto=format&fit=crop&q=80&w=800'
];

export default function Upload({ onUpload }: UploadProps) {
  const [location, setLocation] = useState('');
  const [desc, setDesc] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [previewIdx, setPreviewIdx] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    
    // Simulate network request
    setTimeout(() => {
      onUpload(location, MOCK_IMAGES[previewIdx]);
      setIsUploading(false);
      setPreviewIdx((prev) => (prev + 1) % MOCK_IMAGES.length);
      setDesc('');
    }, 800);
  };

  return (
    <div className="max-w-xl mx-auto md:mt-10 p-6 md:p-8 bg-white rounded-3xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-slate-100">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">📸 활동 인증하기</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <div className="border-2 border-dashed border-sky-200 rounded-2xl h-48 flex flex-col items-center justify-center bg-sky-50 text-sky-400 cursor-pointer hover:bg-sky-100 transition-colors relative overflow-hidden group">
            <img 
              src={MOCK_IMAGES[previewIdx]} 
              alt="preview" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity"
            />
            <div className="z-10 flex flex-col items-center">
              <span className="text-4xl mb-2 drop-shadow-sm">📷</span>
              <span className="text-sm font-semibold">사진을 업로드해주세요 (Mock)</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2">통영 지역 내 위치</label>
          <input 
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
            placeholder="상세 위치를 입력해주세요 (예: 이순신공원 앞바다)"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2">활동 한마디</label>
          <textarea 
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm h-24 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700 resize-none" 
            placeholder="수거한 쓰레기의 종류나 소감을 적어주세요..."
          />
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isUploading}
          className={`w-full py-4 text-lg bg-[#10B981] text-white rounded-xl font-semibold transition-transform ${isUploading ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-105'}`}
        >
          {isUploading ? '업로드 중...' : '구조 완료하기'}
        </motion.button>
      </form>
    </div>
  );
}
