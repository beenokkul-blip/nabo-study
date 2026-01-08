
import React from 'react';
import { motion } from 'framer-motion';
import { JapaneseItem } from '../types';

interface StudyViewProps {
  lessons: JapaneseItem[];
}

const StudyView: React.FC<StudyViewProps> = ({ lessons }) => {
  return (
    <div className="flex flex-col gap-8 pb-10">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">오늘의 학습</h2>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-pink-300 rounded-full" />
          <p className="text-[13px] text-gray-500 font-medium">JLPT N3 단어와 문법 (예문 포함)</p>
        </div>
      </div>

      <div className="grid gap-6">
        {lessons.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-7 rounded-[32px] shadow-sm border border-pink-50 hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-4">
                <span className={`text-[10px] font-bold px-3 py-1 rounded-full tracking-wider ${
                  item.category === '단어' ? 'bg-pink-50 text-pink-500' : 'bg-purple-50 text-purple-500'
                }`}>
                  {item.category}
                </span>
                <span className="text-pink-200 text-[10px] font-black uppercase tracking-widest">No.{(index + 1).toString().padStart(2, '0')}</span>
              </div>
              
              <div className="mb-6">
                <h3 className="text-3xl font-medium text-gray-900 japanese-font mb-2 leading-loose">
                  <ruby>
                    {item.kanji} <rt className="text-pink-400 text-[12px] font-bold mb-1 opacity-80">{item.furigana}</rt>
                  </ruby>
                </h3>
                <p className="text-lg text-gray-800 font-bold tracking-tight">뜻: {item.meaning}</p>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50/50 rounded-[24px] p-5 border border-gray-100/50">
                  <p className="font-black text-[9px] text-gray-300 mb-2 uppercase tracking-widest">사전적 의미</p>
                  <div className="text-[13px] text-gray-600 font-normal leading-relaxed">{item.explanation}</div>
                </div>

                <div className="bg-pink-50/20 rounded-[24px] p-5 border border-pink-100/30">
                  <p className="font-black text-[9px] text-pink-300 mb-2 uppercase tracking-widest">오늘의 예문</p>
                  <div className="text-[14px] text-gray-800 font-normal japanese-font mb-2 leading-relaxed">{item.exampleSentence}</div>
                  <div className="text-[12px] text-gray-500 font-medium">ㄴ {item.exampleMeaning}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center py-6">
        <p className="text-[11px] text-pink-200 font-bold tracking-[0.2em] uppercase">Step by Step, Day by Day</p>
      </div>
    </div>
  );
};

export default StudyView;
