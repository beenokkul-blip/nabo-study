
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { UserState, GgomulType } from '../types';
import { ANIMAL_INFO } from '../constants';
import * as Illustrations from './Illustrations';

interface HomeViewProps {
  userState: UserState;
}

const HomeView: React.FC<HomeViewProps> = ({ userState }) => {
  const targetAnimal = useMemo(() => {
    const animalTypes = Object.values(GgomulType).filter(t => t !== GgomulType.EGG);
    // 현재 성장 사이클에 맞는 동물을 결정
    const cycleCount = Math.floor(userState.totalPoints / 15);
    return animalTypes[cycleCount % animalTypes.length];
  }, [userState.totalPoints]);

  const renderGgomul = () => {
    const level = userState.currentGgomulLevel;
    
    // 1단계: 0~4포인트 (알)
    if (level < 5) {
      return (
        <div className="relative flex flex-col items-center justify-center py-4">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute w-40 h-40 egg-glow rounded-full"
          />
          <motion.div
            initial={{ y: 20, scale: 0.8, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <Illustrations.EggIllustration />
          </motion.div>
          <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 4, repeat: Infinity }} className="w-16 h-2.5 bg-pink-200/40 rounded-full blur-md mt-6" />
        </div>
      );
    } 
    // 2단계: 5~9포인트 (리본 달린 알)
    else if (level < 10) {
      return (
        <div className="relative flex flex-col items-center justify-center py-4">
          <motion.div
            animate={{ scale: [1.1, 1.4, 1.1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute w-44 h-44 egg-glow rounded-full"
          />
          <motion.div
            initial={{ rotate: -5 }}
            animate={{ rotate: 5 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="relative"
          >
            <Illustrations.EggIllustration />
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 text-3xl drop-shadow-md"
            >
              🎀
            </motion.div>
          </motion.div>
          <motion.div animate={{ scale: [1.1, 1.2, 1.1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="w-20 h-3 bg-pink-200/50 rounded-full blur-md mt-6" />
        </div>
      );
    }
    // 3단계: 10~14포인트 (성장한 소동물)
    else {
      return (
        <div className="relative flex items-center justify-center py-2">
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity }} className="absolute w-40 h-40 bg-pink-50/60 rounded-full blur-3xl" />
          <motion.div 
            initial={{ scale: 0.5, y: 30, opacity: 0 }} 
            animate={{ scale: 1.2, y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
            className="relative z-10"
          >
            {ANIMAL_INFO[targetAnimal].component}
            <motion.div 
              animate={{ y: [0, -4, 0], rotate: [0, 10, -10, 0] }} 
              transition={{ duration: 2, repeat: Infinity }} 
              className="absolute -top-6 -right-2 text-2xl"
            >
              ✨
            </motion.div>
          </motion.div>
        </div>
      );
    }
  };

  const getStatusMessage = () => {
    const level = userState.currentGgomulLevel;
    if (level < 5) return "무엇이 태어날까요?";
    if (level < 10) return "알에서 소리가 들려요!";
    return "멋지게 성장했어요!";
  };

  return (
    <div className="flex flex-col items-center h-full">
      <div className="bg-white/70 backdrop-blur-md rounded-[56px] p-10 shadow-2xl shadow-pink-100/30 border border-white/80 w-full flex flex-col items-center relative mb-12">
        <div className="absolute top-0 left-12 right-12 h-1 bg-pink-50/40 rounded-full overflow-hidden">
           <motion.div 
            className="h-full bg-gradient-to-r from-pink-200 to-pink-300" 
            initial={{ width: 0 }} 
            animate={{ width: `${(userState.currentGgomulLevel / 15) * 100}%` }} 
            transition={{ type: "spring", stiffness: 35 }} 
           />
        </div>
        <div className="mb-4 h-48 flex items-center justify-center">{renderGgomul()}</div>
        <div className="text-center">
          <motion.p key={getStatusMessage()} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="text-[15px] font-bold text-gray-500 mb-3 tracking-tight">{getStatusMessage()}</motion.p>
          <div className="bg-white/80 px-4 py-1.5 rounded-full inline-flex items-center gap-2 border border-pink-50 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-300 animate-pulse" />
            <p className="text-[9px] font-black text-pink-300 tracking-[0.2em] uppercase">Step {Math.floor(userState.currentGgomulLevel / 5) + 1}</p>
          </div>
        </div>
      </div>

      <div className="w-full space-y-6 pb-6">
        <DialogueBubble 
          Icon={<Illustrations.CatIllustration />}
          name="아기 고양이" 
          japanese="最近、日本語の勉強はどう？" 
          furigana="さいきん、にほんごのべんきょうはどう？" 
          meaning="요즘 일본어 공부는 어때?" 
          position="left" 
        />
        <DialogueBubble 
          Icon={<Illustrations.ChickIllustration />}
          name="아기 병아리" 
          japanese="毎日続けるのは難しいけど、頑張っているよ。" 
          furigana="まいにちつづけるのはむずかしいけど、がんばっているよ。" 
          meaning="매일 계속하는 건 어렵지만, 열심히 하고 있어." 
          position="right" 
        />
      </div>

      <div className="mt-auto bg-white/30 p-5 rounded-[32px] border border-white/60 shadow-sm w-full flex items-center gap-4">
        <div className="w-10 h-10 bg-pink-50 rounded-2xl flex items-center justify-center">
          <Illustrations.SparkleIllustration />
        </div>
        <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
          5포인트마다 <span className="text-pink-300 font-bold">새로운 변화</span>가 나타나요. 3단계 성장이 끝나면 친구가 수집됩니다!
        </p>
      </div>
    </div>
  );
};

const DialogueBubble: React.FC<{ Icon: React.ReactNode; name: string; japanese: string; furigana: string; meaning: string; position: 'left' | 'right' }> = ({ Icon, name, japanese, furigana, meaning, position }) => (
  <motion.div initial={{ opacity: 0, x: position === 'left' ? -15 : 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`flex gap-4 items-start ${position === 'right' ? 'flex-row-reverse' : ''}`}>
    <div className="w-16 h-16 bg-white/80 rounded-[28px] shadow-sm border border-pink-50/50 flex items-center justify-center p-2 overflow-hidden">
      <div className="scale-[0.5] flex items-center justify-center">{Icon}</div>
    </div>
    <div className={`flex flex-col gap-1 max-w-[75%]`}>
      <span className={`text-[9px] text-gray-400 font-bold px-1 tracking-widest ${position === 'right' ? 'text-right' : ''}`}>{name}</span>
      <div className={`p-4 rounded-[26px] shadow-sm border border-white relative ${position === 'left' ? 'bg-white rounded-tl-none' : 'bg-white/60 rounded-tr-none'}`}>
        <p className="text-[9px] text-pink-400 mb-1 font-bold tracking-tighter japanese-font">{furigana}</p>
        <p className="text-sm text-gray-800 font-normal japanese-font leading-relaxed mb-2">{japanese}</p>
        <div className="h-[1px] bg-pink-50 w-full mb-2" />
        <p className="text-[12px] text-gray-500 font-medium tracking-tight">{meaning}</p>
      </div>
    </div>
  </motion.div>
);

export default HomeView;
