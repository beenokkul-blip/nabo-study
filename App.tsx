
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home as HomeIcon, BookOpen, PenTool, RefreshCw, AlertCircle } from 'lucide-react';
import { TabType, UserState, JapaneseItem, GgomulType, CollectedGgomul } from './types';
import { INITIAL_LESSONS } from './constants';
import { generateDailyLessons } from './services/geminiService';
import HomeView from './components/HomeView';
import StudyView from './components/StudyView';
import QuizView from './components/QuizView';
import CollectionView from './components/CollectionView';
import { HeartIllustration, SparkleIllustration, EggIllustration } from './components/Illustrations';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [userState, setUserState] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem('nabo_user_state');
      return saved ? JSON.parse(saved) : {
        points: 0,
        totalPoints: 0,
        collectedGgomuls: [],
        currentGgomulLevel: 0,
        lastUpdated: '',
      };
    } catch {
      return {
        points: 0,
        totalPoints: 0,
        collectedGgomuls: [],
        currentGgomulLevel: 0,
        lastUpdated: '',
      };
    }
  });

  const [lessons, setLessons] = useState<JapaneseItem[]>(() => {
    try {
      const saved = localStorage.getItem('nabo_lessons');
      return saved ? JSON.parse(saved) : INITIAL_LESSONS;
    } catch {
      return INITIAL_LESSONS;
    }
  });

  const checkDailyUpdate = useCallback(async () => {
    const today = new Date().toISOString().split('T')[0];
    if (userState.lastUpdated !== today) {
      setIsLoading(true);
      setError(null);
      try {
        const newLessons = await generateDailyLessons();
        if (newLessons && newLessons.length > 0) {
          setLessons(newLessons);
          setUserState(prev => ({ ...prev, lastUpdated: today }));
        }
      } catch (err: any) {
        console.error("Daily update failed:", err);
        if (err.message === "API_KEY_MISSING") {
          setError("Vercel 환경 변수에 API_KEY를 추가해주세요.");
        } else {
          setError("데이터를 가져오는 중 문제가 발생했습니다.");
        }
      } finally {
        setIsLoading(false);
      }
    }
  }, [userState.lastUpdated]);

  useEffect(() => {
    checkDailyUpdate();
  }, [checkDailyUpdate]);

  useEffect(() => {
    localStorage.setItem('nabo_user_state', JSON.stringify(userState));
  }, [userState]);

  useEffect(() => {
    localStorage.setItem('nabo_lessons', JSON.stringify(lessons));
  }, [lessons]);

  const addPoint = useCallback(() => {
    setUserState(prev => {
      const newPoints = prev.points + 1;
      const newTotalPoints = prev.totalPoints + 1;
      const newLevel = prev.currentGgomulLevel + 1;

      if (newLevel >= 15) {
        const animalTypes = Object.values(GgomulType).filter(t => t !== GgomulType.EGG);
        const randomType = animalTypes[Math.floor(Math.random() * animalTypes.length)];
        const newGgomul: CollectedGgomul = {
          id: Date.now().toString(),
          name: `${prev.collectedGgomuls.length + 1}번째 꼬물이`,
          type: randomType,
          collectedAt: Date.now(),
          emoji: "", 
        };

        return {
          ...prev,
          points: newPoints,
          totalPoints: newTotalPoints,
          currentGgomulLevel: 0,
          collectedGgomuls: [...prev.collectedGgomuls, newGgomul],
        };
      }

      return {
        ...prev,
        points: newPoints,
        totalPoints: newTotalPoints,
        currentGgomulLevel: newLevel,
      };
    });
  }, []);

  const renderContent = () => {
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-6 p-10 text-center">
          <div className="relative">
            <EggIllustration />
            <AlertCircle className="absolute -top-2 -right-2 text-red-400 bg-white rounded-full w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-gray-800">잠시만요!</h2>
            <p className="text-sm text-gray-500 leading-relaxed">{error}</p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-pink-100 text-pink-500 rounded-full font-bold text-sm hover:bg-pink-200 transition-colors"
          >
            다시 시도하기
          </button>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <RefreshCw className="w-10 h-10 text-pink-300 animate-spin" />
          <p className="text-pink-400 font-bold">오늘의 일본어를 준비하고 있어요...</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'home': return <HomeView userState={userState} />;
      case 'study': return <StudyView lessons={lessons} />;
      case 'quiz': return <QuizView lessons={lessons} onCorrectAnswer={addPoint} />;
      case 'collection': return <CollectionView collectedGgomuls={userState.collectedGgomuls} />;
      default: return <HomeView userState={userState} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-white shadow-2xl flex flex-col overflow-hidden relative border-x border-pink-100">
      <header className="p-4 bg-white border-b border-pink-50 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="bg-pink-100 p-2 rounded-full">
            <HeartIllustration className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-gray-700">나보는 공부해</h1>
        </div>
        <div className="flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
          <SparkleIllustration className="w-4 h-4" />
          <span className="text-sm font-bold text-purple-600">{userState.totalPoints}</span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto bg-[#FFF9FB]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (isLoading ? '-loading' : '-ready')}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full p-6"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="bg-white border-t border-pink-100 px-6 py-4 flex justify-between items-center z-10">
        <NavButton active={activeTab === 'home'} icon={<HomeIcon />} label="홈" onClick={() => setActiveTab('home')} />
        <NavButton active={activeTab === 'study'} icon={<BookOpen />} label="학습" onClick={() => setActiveTab('study')} />
        <NavButton active={activeTab === 'quiz'} icon={<PenTool />} label="퀴즈" onClick={() => setActiveTab('quiz')} />
        <NavButton active={activeTab === 'collection'} icon={<HeartIllustration className="w-6 h-6" />} label="수집" onClick={() => setActiveTab('collection')} />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; icon: React.ReactNode; label: string; onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-pink-400 scale-110' : 'text-gray-400'}`}
  >
    {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { className: 'w-6 h-6' }) : icon}
    <span className="text-xs font-medium">{label}</span>
  </button>
);

export default App;
