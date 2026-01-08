
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JapaneseItem, QuizQuestion } from '../types';
import { generateQuizFromLessons } from '../services/geminiService';
import { Loader2, CheckCircle2, XCircle, ChevronRight, Sparkles, Trophy } from 'lucide-react';
import { HeartIllustration } from './Illustrations';

interface QuizViewProps {
  lessons: JapaneseItem[];
  onCorrectAnswer: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ lessons, onCorrectAnswer }) => {
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [sessionScore, setSessionScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      const data = await generateQuizFromLessons(lessons);
      setQuizzes(data);
      setLoading(false);
    };
    fetchQuiz();
  }, [lessons]);

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === quizzes[currentIndex].answerIndex) {
      setShowFeedback('correct');
      setSessionScore(prev => prev + 1);
      onCorrectAnswer();
    } else {
      setShowFeedback('wrong');
    }
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowFeedback(null);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSessionScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowFeedback(null);
    setIsFinished(false);
  };

  const getResultInfo = (score: number) => {
    switch (score) {
      case 5: return { text: "보보는 천재예요!", color: "text-pink-500" };
      case 4: return { text: "보보는 잘했어요!", color: "text-blue-500" };
      case 3: return { text: "보보는 힘냈어요!", color: "text-green-500" };
      case 2: return { text: "보보는 힘내야 해요!", color: "text-orange-500" };
      case 1: return { text: "보보는 바보예요!", color: "text-red-400" };
      default: return { text: "보보야.", color: "text-gray-400" };
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <Loader2 className="w-10 h-10 text-pink-400 animate-spin" />
        <p className="text-pink-500 font-bold animate-pulse">꼬물이가 문제를 내고 있어요...</p>
      </div>
    );
  }

  if (isFinished) {
    const result = getResultInfo(sessionScore);
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full text-center p-4"
      >
        <div className="mb-8 relative">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-pink-100/50 rounded-full blur-2xl"
          />
          <HeartIllustration className="w-32 h-32 relative z-10" />
        </div>

        <div className="space-y-2 mb-10">
          <p className="text-[11px] font-black text-pink-300 uppercase tracking-[0.2em]">Quiz Completed</p>
          <div className="flex items-center justify-center gap-1 text-5xl font-black text-gray-800">
            <span>{sessionScore}</span>
            <span className="text-2xl text-gray-300">/</span>
            <span className="text-2xl text-gray-300">{quizzes.length}</span>
          </div>
          <motion.h3 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`text-3xl font-black mt-6 ${result.color} tracking-tight`}
          >
            {result.text}
          </motion.h3>
        </div>

        <button
          onClick={resetQuiz}
          className="w-full max-w-[240px] bg-gray-900 text-white py-5 rounded-[28px] font-bold shadow-xl flex items-center justify-center gap-2 group hover:bg-black transition-colors"
        >
          <Trophy className="w-4 h-4" />
          <span>다시 도전하기</span>
        </button>
      </motion.div>
    );
  }

  const currentQuiz = quizzes[currentIndex];

  const renderOption = (text: string) => {
    const match = text.match(/(.+)\((.+)\)/);
    if (match) {
      return (
        <ruby className="japanese-font text-lg">
          {match[1]} <rt className="text-[10px] text-pink-400/80">{match[2]}</rt>
        </ruby>
      );
    }
    return <span className="japanese-font text-lg">{text}</span>;
  };

  return (
    <div className="flex flex-col h-full gap-6 relative">
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <h2 className="text-xl font-black text-gray-900">오늘의 퀴즈</h2>
          <p className="text-[10px] text-pink-300 font-bold uppercase tracking-widest">Test your memory</p>
        </div>
        <span className="bg-pink-50 text-pink-500 px-3 py-1 rounded-full text-xs font-black">
          {currentIndex + 1} / {quizzes.length}
        </span>
      </div>

      <div className="bg-white p-8 rounded-[40px] shadow-sm border border-pink-50 min-h-[160px] flex items-center justify-center text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-100 via-purple-100 to-pink-100" />
        <p className="text-lg font-bold text-gray-800 leading-relaxed break-keep">
          {currentQuiz.question}
        </p>
      </div>

      <div className="grid gap-4">
        {currentQuiz.options.map((option, idx) => {
          let style = "bg-white border-pink-50 text-gray-700 hover:border-pink-200 hover:bg-pink-50/30 transition-all cursor-pointer";
          if (isAnswered && idx === selectedOption) {
            style = idx === currentQuiz.answerIndex 
              ? "bg-pink-100 border-pink-300 text-pink-600" 
              : "bg-gray-100 border-gray-300 text-gray-500";
          }

          return (
            <motion.div
              key={idx}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleOptionSelect(idx)}
              className={`p-5 rounded-[28px] border-2 font-medium flex items-center justify-center shadow-sm ${style}`}
            >
              {renderOption(option)}
            </motion.div>
          );
        })}
      </div>

      {/* Feedback Popup Modal */}
      <AnimatePresence>
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-white/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-sm rounded-[48px] shadow-2xl border border-pink-50 p-8 flex flex-col items-center text-center relative overflow-hidden"
            >
              {showFeedback === 'correct' && (
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: 200, x: Math.random() * 300 - 150, opacity: 1 }}
                      animate={{ y: -300, opacity: 0 }}
                      transition={{ duration: 1.5, delay: i * 0.1 }}
                      className="absolute bottom-0"
                    >
                      <Sparkles className="text-yellow-400 w-6 h-6" />
                    </motion.div>
                  ))}
                </div>
              )}

              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
                showFeedback === 'correct' ? 'bg-pink-50 text-pink-500' : 'bg-gray-100 text-gray-400'
              }`}>
                {showFeedback === 'correct' ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
              </div>

              <h3 className={`text-2xl font-black mb-2 ${
                showFeedback === 'correct' ? 'text-pink-500' : 'text-gray-600'
              }`}>
                {showFeedback === 'correct' ? '정답입니다!' : '아쉬워요!'}
              </h3>
              
              <div className="bg-gray-50/80 rounded-[32px] p-6 mb-8 w-full border border-gray-100">
                <p className="text-[13px] text-gray-600 leading-relaxed font-medium">
                  {currentQuiz.explanation}
                </p>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-gray-900 text-white py-5 rounded-[28px] font-bold shadow-xl flex items-center justify-center gap-2 group hover:bg-black transition-colors"
              >
                <span>{currentIndex === quizzes.length - 1 ? '결과 확인하기' : '다음 문제'}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizView;
