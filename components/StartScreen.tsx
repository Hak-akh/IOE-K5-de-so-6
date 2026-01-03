
import React, { useState } from 'react';
import { Button } from './Button';

interface StartScreenProps {
  onStart: (name: string) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => { 
    e.preventDefault(); 
    if (name.trim()) onStart(name.trim()); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-800 p-6 overflow-hidden relative">
      {/* Decorative Circles */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-400/20 rounded-full blur-3xl"></div>

      <div className="bg-white rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] p-10 sm:p-20 max-w-xl w-full text-center relative z-10 animate-slide-up">
        <div className="mb-12">
          <div className="w-24 h-24 bg-blue-100 rounded-3xl mx-auto flex items-center justify-center mb-6 animate-float shadow-xl shadow-blue-200">
            <span className="text-5xl">🏆</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4 tracking-tight">IOE K5</h1>
          <p className="text-blue-500 font-extrabold text-xl tracking-widest uppercase">ĐỀ LUYỆN TẬP SỐ 05</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="h-1 w-12 bg-slate-200 rounded-full"></span>
            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Powered by AI Prep</span>
            <span className="h-1 w-12 bg-slate-200 rounded-full"></span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="text-left">
            <label className="block text-sm font-black text-slate-400 mb-3 uppercase tracking-widest ml-4">Danh tính của bạn</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Nhập tên của bạn..." 
              className="w-full px-8 py-5 rounded-[2rem] border-4 border-slate-50 bg-slate-50 text-slate-800 font-black text-xl placeholder:text-slate-300 focus:border-blue-500 focus:bg-white focus:shadow-2xl outline-none transition-all duration-300" 
              required 
              autoFocus
            />
          </div>
          <Button 
            type="submit" 
            className="w-full rounded-[2rem] py-6 shadow-2xl shadow-blue-400/50" 
            size="lg" 
            disabled={!name.trim()}
          >
            Bắt đầu chinh phục
          </Button>
        </form>

        <p className="mt-12 text-slate-400 font-bold text-sm leading-relaxed">
          Bài tập bao gồm 200 câu hỏi đa dạng<br/>
          (Trắc nghiệm, Điền từ, Sắp xếp câu)
        </p>
      </div>
    </div>
  );
};
