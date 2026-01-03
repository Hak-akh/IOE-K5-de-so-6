
import React, { useState, useEffect } from 'react';
import { Question, QuestionType } from '../types';
import { Button } from './Button';
import { AudioPlayer } from './AudioPlayer';
import { normalizeString } from '../utils';

interface QuestionCardProps {
  question: Question;
  onAnswer: (response: string) => void;
  isAnswered: boolean;
  userAnswer?: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ 
  question, 
  onAnswer, 
  isAnswered, 
  userAnswer 
}) => {
  const [inputVal, setInputVal] = useState('');
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState('');

  useEffect(() => { 
    setInputVal(''); 
    setSelectedParts([]); 
    setShowHint(false);
    setHintText('');
  }, [question.id]);

  const isCorrect = userAnswer && normalizeString(userAnswer) === normalizeString(question.correctAnswer);

  const handleMCSelect = (opt: string) => !isAnswered && onAnswer(opt);
  const handleInputSubmit = (e: React.FormEvent) => { 
    e.preventDefault(); 
    if (!isAnswered && inputVal.trim()) onAnswer(inputVal.trim()); 
  };
  const handlePartClick = (part: string) => { 
    if (!isAnswered) {
      if (selectedParts.includes(part)) {
        // Find the index of the last occurrence if there are duplicates, or just use filter for simplicity if no duplicates
        // Note: Rearrange parts might have identical words, so we handle by index ideally, 
        // but the data provided doesn't usually have many identical words in one sentence.
        const firstIdx = selectedParts.indexOf(part);
        const newParts = [...selectedParts];
        newParts.splice(firstIdx, 1);
        setSelectedParts(newParts);
      } else {
        setSelectedParts(prev => [...prev, part]);
      }
    }
  };
  const handleRearrangeSubmit = () => !isAnswered && selectedParts.length > 0 && onAnswer(selectedParts.join(' '));

  const generateHint = () => {
    if (hintText) return;
    let text = '';
    if (question.type === QuestionType.MULTIPLE_CHOICE) {
      const wrongOptions = question.options?.filter(opt => opt !== question.correctAnswer) || [];
      if (wrongOptions.length > 0) {
        const randomWrong = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];
        text = `Gợi ý: Hãy xem xét kỹ, đáp án "${randomWrong}" có vẻ không đúng.`;
      }
    } else if (question.type === QuestionType.FILL_IN_BLANK) {
      const answer = question.correctAnswer.trim();
      text = `Từ này có ${answer.length} chữ cái. Hãy thử nghĩ về các từ liên quan đến chủ đề này.`;
    } else {
      const words = question.correctAnswer.split(' ');
      text = `Gợi ý: Câu này bắt đầu bằng từ "${words[0]}".`;
    }
    setHintText(text);
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-10 transform transition-all duration-500 ease-out">
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col">
        {/* Header */}
        <div className="bg-slate-50 px-8 py-5 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="px-4 py-1 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-200">
              {question.type.replace(/_/g, ' ')}
            </span>
            {!isAnswered && (
              <button 
                onClick={() => { generateHint(); setShowHint(!showHint); }} 
                className="text-xs font-extrabold text-amber-500 hover:text-amber-600 flex items-center gap-1 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                {showHint ? 'Ẩn Gợi ý' : 'Xem Gợi ý'}
              </button>
            )}
          </div>
          <span className="text-xs font-bold text-slate-300">ID: {question.id}</span>
        </div>

        <div className="p-8 sm:p-12">
          {/* Media Section */}
          <div className="mb-10 space-y-6">
            {question.imageUrl && (
              <div className="flex justify-center group">
                <div className="relative overflow-hidden rounded-3xl shadow-xl transition-transform duration-500 hover:scale-[1.02]">
                  <img 
                    src={question.imageUrl} 
                    className="max-h-72 object-cover" 
                    onError={(e: any) => e.target.style.display = 'none'} 
                    alt="Question content"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent pointer-events-none"></div>
                </div>
              </div>
            )}
            {question.audioUrl && (
              <div className="flex justify-center">
                <AudioPlayer src={question.audioUrl} />
              </div>
            )}
          </div>

          {/* Hint Overlay */}
          {showHint && !isAnswered && (
            <div className="mb-8 bg-amber-50 p-5 rounded-3xl text-sm text-amber-800 border-2 border-amber-100 flex items-start gap-4 animate-bounce-short">
              <span className="text-2xl">💡</span>
              <p className="font-semibold">{hintText}</p>
            </div>
          )}

          {/* Question Text */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-10 leading-relaxed text-center">
            {question.questionText}
          </h2>
          
          {/* Answer Inputs */}
          <div className="space-y-4">
            {question.type === QuestionType.MULTIPLE_CHOICE && (
              <div className="grid grid-cols-1 gap-4">
                {question.options?.map((opt, idx) => {
                  const isCorrectOpt = opt === question.correctAnswer;
                  const isUserSelection = opt === userAnswer;
                  let btnClass = "bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1";
                  
                  if (isAnswered) {
                    if (isCorrectOpt) btnClass = "bg-emerald-50 border-emerald-500 text-emerald-700 ring-4 ring-emerald-50";
                    else if (isUserSelection) btnClass = "bg-rose-50 border-rose-500 text-rose-700 opacity-100";
                    else btnClass = "bg-slate-50 border-slate-100 text-slate-300 opacity-60";
                  }

                  return (
                    <button 
                      key={idx} 
                      onClick={() => handleMCSelect(opt)} 
                      disabled={isAnswered} 
                      className={`w-full p-6 rounded-[1.5rem] text-left border-2 font-bold transition-all duration-300 flex items-center gap-6 ${btnClass}`}
                    >
                      <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isAnswered ? (isCorrectOpt ? 'bg-emerald-500 text-white' : isUserSelection ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-400') : 'bg-slate-100 text-slate-500 group-hover:bg-blue-600 group-hover:text-white'}`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-lg">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {question.type === QuestionType.FILL_IN_BLANK && (
              <form onSubmit={handleInputSubmit} className="flex flex-col gap-4">
                <div className="relative group">
                  <input 
                    type="text" 
                    value={isAnswered ? userAnswer : inputVal} 
                    onChange={(e) => setInputVal(e.target.value)} 
                    disabled={isAnswered} 
                    className={`w-full p-6 rounded-[1.5rem] border-4 text-2xl font-black text-center outline-none transition-all ${isAnswered ? (isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-rose-500 bg-rose-50 text-rose-800') : 'border-slate-100 bg-slate-50 focus:border-blue-500 focus:bg-white focus:shadow-2xl'}`} 
                    placeholder="Viết đáp án tại đây..." 
                  />
                  {!isAnswered && (
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-black text-slate-300 pointer-events-none uppercase">
                      {inputVal.length} letters
                    </div>
                  )}
                </div>
                {!isAnswered && (
                  <Button type="submit" size="lg" className="w-full rounded-[1.5rem]">Xác nhận</Button>
                )}
              </form>
            )}

            {question.type === QuestionType.REARRANGE && (
              <div className="space-y-8">
                {/* Available Parts */}
                <div className="flex flex-wrap justify-center gap-3 p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100 shadow-inner">
                  {question.rearrangeParts?.map((part, idx) => {
                    // Count how many times this word appeared in original and how many used so far
                    const countInOriginal = question.rearrangeParts?.filter(p => p === part).length || 0;
                    const countUsed = selectedParts.filter(p => p === part).length;
                    const isFullyUsed = countUsed >= countInOriginal;

                    return (
                      <button 
                        key={idx} 
                        onClick={() => handlePartClick(part)} 
                        disabled={isAnswered || isFullyUsed} 
                        className={`px-5 py-3 rounded-2xl bg-white border-2 font-bold shadow-sm transition-all active:scale-95 ${isFullyUsed ? 'opacity-0 pointer-events-none scale-50' : 'hover:border-blue-500 hover:text-blue-600 hover:shadow-lg'}`}
                      >
                        {part}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Area */}
                <div className={`min-h-[120px] p-8 rounded-[2rem] border-4 border-dashed flex flex-wrap justify-center gap-3 items-center transition-all ${isAnswered ? (isCorrect ? 'border-emerald-500 bg-emerald-50/50' : 'border-rose-500 bg-rose-50/50') : 'border-slate-200 bg-white shadow-xl'}`}>
                  {selectedParts.length === 0 && !isAnswered && (
                    <div className="w-full text-center text-slate-400 font-bold italic opacity-50">Bấm từ để xếp câu...</div>
                  )}
                  {selectedParts.map((part, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => handlePartClick(part)} 
                      disabled={isAnswered} 
                      className="bg-blue-600 text-white px-5 py-2.5 rounded-2xl border-2 border-blue-500 font-bold shadow-lg hover:bg-rose-500 hover:border-rose-400 transition-colors group relative"
                    >
                      {part}
                      {!isAnswered && <span className="absolute -top-1 -right-1 bg-white text-rose-500 w-4 h-4 rounded-full text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100">✕</span>}
                    </button>
                  ))}
                </div>
                {!isAnswered && (
                  <div className="flex justify-center">
                    <Button onClick={handleRearrangeSubmit} disabled={selectedParts.length === 0} size="lg" className="px-12 rounded-[1.5rem]">Xác nhận</Button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Feedback & Explanation */}
          {isAnswered && (
            <div className={`mt-12 p-8 rounded-[2rem] border-l-8 shadow-2xl animate-slide-up ${isCorrect ? 'bg-emerald-50 border-emerald-500' : 'bg-rose-50 border-rose-500'}`}>
              <div className="flex items-start gap-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white text-2xl shadow-lg ${isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                  {isCorrect ? '✓' : '✕'}
                </div>
                <div className="flex-1">
                  <h3 className={`font-black text-2xl mb-3 ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                    {isCorrect ? 'TUYỆT VỜI!' : 'HAY LẮM, NHƯNG...'}
                  </h3>
                  {!isCorrect && (
                    <div className="mb-4">
                      <p className="text-rose-600 font-black text-xs uppercase tracking-widest mb-1">ĐÁP ÁN ĐÚNG LÀ:</p>
                      <p className="text-xl font-black text-slate-800 bg-white/50 p-4 rounded-2xl inline-block border-2 border-rose-100">{question.correctAnswer}</p>
                    </div>
                  )}
                  <div className="bg-white/80 p-6 rounded-3xl text-slate-700">
                    <span className="font-black text-blue-600 block mb-2 uppercase text-xs tracking-widest">GIẢI THÍCH</span>
                    <p className="font-semibold leading-relaxed">{question.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
