
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, UserAnswer } from './types';
import { QUIZ_DATA } from './data';
import { StartScreen } from './components/StartScreen';
import { QuestionCard } from './components/QuestionCard';
import { ResultScreen } from './components/ResultScreen';
import { QuestionGrid } from './components/QuestionGrid';
import { Button } from './components/Button';
import { normalizeString } from './utils';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [userName, setUserName] = useState('');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [showGrid, setShowGrid] = useState(false);

  // Initialize a session
  const startSession = useCallback((questions: Question[]) => {
    setActiveQuestions(questions);
    setCurrentIndex(0);
    setUserAnswers([]);
    setGameState(GameState.PLAYING);
  }, []);

  const handleStart = (name: string) => {
    setUserName(name);
    startSession(QUIZ_DATA);
  };

  const handleAnswer = (response: string) => {
    const q = activeQuestions[currentIndex];
    const isCorrect = normalizeString(response) === normalizeString(q.correctAnswer);
    
    setUserAnswers(prev => {
      // Remove old answer for this question if exists, then add new one
      const filtered = prev.filter(a => a.questionId !== q.id);
      return [...filtered, { questionId: q.id, userResponse: response, isCorrect }];
    });
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinish = () => setGameState(GameState.FINISHED);

  const handleRetryWrong = () => {
    const wrongIds = userAnswers.filter(a => !a.isCorrect).map(a => a.questionId);
    const wrongQuestions = QUIZ_DATA.filter(q => wrongIds.includes(q.id));
    if (wrongQuestions.length > 0) {
      startSession(wrongQuestions);
    } else {
      startSession(QUIZ_DATA);
    }
  };

  if (gameState === GameState.START) {
    return <StartScreen onStart={handleStart} />;
  }

  if (gameState === GameState.FINISHED) {
    return (
      <ResultScreen 
        userName={userName} 
        userAnswers={userAnswers} 
        onRetryAll={() => startSession(QUIZ_DATA)} 
        onRetryWrong={handleRetryWrong} 
      />
    );
  }

  const currentQ = activeQuestions[currentIndex];
  const answer = userAnswers.find(a => a.questionId === currentQ.id);
  const isAnswered = !!answer;
  const isLast = currentIndex === activeQuestions.length - 1;
  const currentScore = userAnswers.filter(a => a.isCorrect).length * 10;
  const progressPercent = (userAnswers.length / activeQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-6 pb-40 relative overflow-x-hidden">
      
      {/* HUD / Header */}
      <div className="w-full max-w-4xl flex flex-col sm:flex-row justify-between items-center mb-10 bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] shadow-xl border border-white gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-200">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Thí sinh</span>
            <span className="font-black text-slate-800 text-lg leading-tight">{userName}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-12 sm:border-l sm:border-r sm:border-slate-100 sm:px-12">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Điểm số</span>
            <span className="font-black text-emerald-600 text-3xl">{currentScore}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tiến độ</span>
            <span className="font-black text-blue-600 text-3xl">
              {currentIndex + 1}<span className="text-slate-200 text-xl font-bold"> / {activeQuestions.length}</span>
            </span>
          </div>
        </div>

        <button 
          onClick={() => setShowGrid(true)} 
          className="flex items-center gap-3 px-6 py-3 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-2xl text-sm font-black text-slate-600 transition-all active:scale-95 group shadow-sm"
        >
          <svg className="w-5 h-5 opacity-50 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24"><path d="M4 11h5V5H4v6zm0 7h5v-6H4v6zm7 0h5v-6h-5v6zm0-13v6h5V5h-5zM4 11h5V5H4v6zm0 7h5v-6H4v6zm7 0h5v-6h-5v6zm0-13v6h5V5h-5z"/></svg>
          MỞ BẢN ĐỒ
        </button>
      </div>

      {/* Main Progress Bar */}
      <div className="w-full max-w-4xl bg-slate-200/50 rounded-full h-4 mb-12 overflow-hidden p-1 shadow-inner">
        <div 
          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-700 ease-out shadow-lg" 
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
      
      {/* Question Zone */}
      <div className="w-full animate-fade-in">
        <QuestionCard 
          question={currentQ} 
          onAnswer={handleAnswer} 
          isAnswered={isAnswered} 
          userAnswer={answer?.userResponse} 
        />
      </div>
      
      {/* Sticky Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent backdrop-blur-[2px] z-[50]">
        <div className="w-full max-w-4xl mx-auto flex justify-between items-center gap-6">
          <Button 
            onClick={handlePrev} 
            variant="outline" 
            disabled={currentIndex === 0} 
            className="w-32 py-4 shadow-lg bg-white"
          >
            ← TRƯỚC
          </Button>

          <div className="flex-1 flex justify-center gap-4">
            {isAnswered ? (
              <>
                {!isLast && (
                  <Button 
                    onClick={handleNext} 
                    className="flex-1 py-4 text-xl shadow-2xl shadow-blue-500/40 animate-float"
                  >
                    TIẾP THEO →
                  </Button>
                )}
                <Button 
                  onClick={handleFinish} 
                  variant={userAnswers.length === activeQuestions.length ? "secondary" : "danger"} 
                  className="px-8"
                >
                  NỘP BÀI
                </Button>
              </>
            ) : (
              <Button 
                onClick={handleNext} 
                variant="ghost" 
                className="font-black text-slate-400 hover:text-slate-600 tracking-widest"
              >
                BỎ QUA CÂU NÀY
              </Button>
            )}
          </div>

          <Button 
            onClick={handleNext} 
            variant="outline" 
            disabled={isLast} 
            className={`w-32 py-4 shadow-lg bg-white ${isAnswered ? 'opacity-0 pointer-events-none' : ''}`}
          >
            SAU →
          </Button>
        </div>
      </div>

      {/* Modals */}
      {showGrid && (
        <QuestionGrid 
          questions={activeQuestions} 
          userAnswers={userAnswers} 
          currentIndex={currentIndex} 
          onJump={setCurrentIndex} 
          onClose={() => setShowGrid(false)} 
        />
      )}
    </div>
  );
};

export default App;
