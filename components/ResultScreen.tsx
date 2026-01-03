
import React from 'react';
import { UserAnswer, Question } from '../types';
import { Button } from './Button';
import { QUIZ_DATA } from '../data';

interface ResultScreenProps {
  userName: string;
  userAnswers: UserAnswer[];
  onRetryAll: () => void;
  onRetryWrong: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ 
  userName, 
  userAnswers, 
  onRetryAll, 
  onRetryWrong 
}) => {
  const correct = userAnswers.filter(a => a.isCorrect).length;
  const total = userAnswers.length;
  const percent = total > 0 ? Math.round((correct/total)*100) : 0;
  const hasWrong = correct < total;
  const score = correct * 10;

  const getPerformanceMessage = () => {
    if (percent >= 90) return "TUYỆT ĐỈNH! Bạn là một thiên tài tiếng Anh.";
    if (percent >= 75) return "RẤT TỐT! Cố gắng thêm chút nữa để đạt điểm tuyệt đối nhé.";
    if (percent >= 50) return "CỐ LÊN! Bạn đang đi đúng hướng rồi đấy.";
    return "ĐỪNG NẢN LÒNG! Luyện tập nhiều hơn sẽ giúp bạn tiến bộ.";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 animate-fade-in">
      <div className="bg-white rounded-[3rem] shadow-2xl p-10 sm:p-16 max-w-4xl w-full text-center border border-slate-100">
        
        {/* Animated Progress Circle */}
        <div className="mb-10 relative inline-block group">
          <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <svg className="w-48 h-48 transform -rotate-90 relative" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#f1f5f9" strokeWidth="12" />
            <circle 
              cx="60" cy="60" r="54" fill="none" 
              stroke={percent >= 80 ? '#10b981' : percent >= 50 ? '#3b82f6' : '#ef4444'} 
              strokeWidth="12" 
              strokeDasharray="339.292" 
              strokeDashoffset={339.292 - (339.292 * percent) / 100} 
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out" 
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className="text-5xl font-black text-slate-800">{percent}%</span>
          </div>
        </div>

        <h2 className="text-4xl font-black text-slate-800 mb-2">Chúc mừng, {userName}!</h2>
        <p className="text-slate-500 font-bold text-xl mb-10">{getPerformanceMessage()}</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-blue-50 p-8 rounded-[2rem] border-2 border-blue-100 shadow-sm">
            <p className="text-xs font-black text-blue-400 uppercase tracking-widest mb-1">Điểm số</p>
            <p className="text-4xl font-black text-blue-600">{score}</p>
          </div>
          <div className="bg-emerald-50 p-8 rounded-[2rem] border-2 border-emerald-100 shadow-sm">
            <p className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-1">Câu đúng</p>
            <p className="text-4xl font-black text-emerald-600">{correct}</p>
          </div>
          <div className="bg-rose-50 p-8 rounded-[2rem] border-2 border-rose-100 shadow-sm">
            <p className="text-xs font-black text-rose-400 uppercase tracking-widest mb-1">Câu sai</p>
            <p className="text-4xl font-black text-rose-600">{total - correct}</p>
          </div>
        </div>

        {hasWrong && (
          <div className="text-left mb-10">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-6 bg-rose-500 rounded-full"></span> Danh sách cần ôn lại
            </h3>
            <div className="max-h-60 overflow-y-auto custom-scrollbar border-2 border-slate-100 rounded-[2rem] p-4 bg-slate-50/50">
              <div className="space-y-3">
                {userAnswers.filter(a => !a.isCorrect).map((ans, i) => {
                  const q = QUIZ_DATA.find(x => x.id === ans.questionId);
                  return q ? (
                    <div key={i} className="text-sm p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start gap-4">
                        <span className="font-black text-rose-500 text-lg shrink-0">#{q.id}</span>
                        <div className="flex-1">
                          <p className="font-bold text-slate-700 leading-relaxed mb-2">{q.questionText}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-emerald-500 uppercase bg-emerald-50 px-2 py-0.5 rounded">Đáp án đúng:</span>
                            <span className="font-black text-emerald-600">{q.correctAnswer}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={onRetryAll} size="lg" className="rounded-2xl px-12">Chơi lại từ đầu</Button>
          {hasWrong && (
            <Button onClick={onRetryWrong} variant="danger" size="lg" className="rounded-2xl px-12">Làm lại câu sai</Button>
          )}
        </div>
      </div>
    </div>
  );
};
