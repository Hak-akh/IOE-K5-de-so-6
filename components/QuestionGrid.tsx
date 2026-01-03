
import React from 'react';
import { Question, UserAnswer } from '../types';

interface QuestionGridProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  currentIndex: number;
  onJump: (index: number) => void;
  onClose: () => void;
}

export const QuestionGrid: React.FC<QuestionGridProps> = ({ 
  questions, 
  userAnswers, 
  currentIndex, 
  onJump, 
  onClose 
}) => {
  const getStatusColor = (q: Question, idx: number) => {
    const ans = userAnswers.find(a => a.questionId === q.id);
    if (idx === currentIndex) return "ring-4 ring-blue-400 border-blue-600 text-blue-700 bg-white scale-110 z-10 shadow-xl";
    if (!ans) return "bg-slate-100 text-slate-400 border-slate-200 hover:bg-slate-200";
    return ans.isCorrect 
      ? "bg-emerald-500 text-white border-emerald-600 shadow-md shadow-emerald-200" 
      : "bg-rose-500 text-white border-rose-600 shadow-md shadow-rose-200";
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden animate-slide-up">
        <div className="p-8 border-b flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-3xl font-black text-slate-800">Bản đồ câu hỏi</h2>
            <p className="text-slate-500 font-bold mt-1">Đã hoàn thành: <span className="text-blue-600">{userAnswers.length}</span> / {questions.length}</p>
          </div>
          <button 
            onClick={onClose} 
            className="w-12 h-12 flex items-center justify-center bg-slate-200 hover:bg-slate-300 rounded-full transition-colors text-slate-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-15 gap-3">
            {questions.map((q, idx) => (
              <button 
                key={q.id} 
                onClick={() => { onJump(idx); onClose(); }} 
                className={`h-12 w-12 rounded-2xl font-black text-sm border-2 transition-all duration-300 ${getStatusColor(q, idx)}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-6 bg-slate-50 border-t flex flex-wrap gap-8 justify-center items-center">
          <div className="flex items-center gap-3 font-bold text-slate-600 text-sm">
            <span className="w-4 h-4 bg-emerald-500 rounded-lg shadow-sm"></span> Đúng
          </div>
          <div className="flex items-center gap-3 font-bold text-slate-600 text-sm">
            <span className="w-4 h-4 bg-rose-500 rounded-lg shadow-sm"></span> Sai
          </div>
          <div className="flex items-center gap-3 font-bold text-slate-600 text-sm">
            <span className="w-4 h-4 border-2 border-blue-500 bg-white rounded-lg shadow-sm"></span> Đang xem
          </div>
          <div className="flex items-center gap-3 font-bold text-slate-600 text-sm">
            <span className="w-4 h-4 bg-slate-200 rounded-lg shadow-sm"></span> Chưa làm
          </div>
        </div>
      </div>
    </div>
  );
}
