
import React from 'react';
import { motion } from 'framer-motion';
import { CollectedGgomul, GgomulType } from '../types';
import { ANIMAL_INFO } from '../constants';

interface CollectionViewProps {
  collectedGgomuls: CollectedGgomul[];
}

const CollectionView: React.FC<CollectionViewProps> = ({ collectedGgomuls }) => {
  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">나의 꼬물이들</h2>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-pink-200 rounded-full" />
          <p className="text-[13px] text-gray-400 font-medium">함께 공부하며 만난 소중한 친구들이에요.</p>
        </div>
      </div>

      {/* Scattered Collection Area */}
      <div className="flex-1 bg-white/40 rounded-[48px] border border-white p-8 relative overflow-hidden shadow-inner">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-50/50 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-50/50 rounded-full blur-3xl -z-10" />

        {collectedGgomuls.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full opacity-30 gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-300" />
            <p className="text-xs font-bold text-gray-400">아직 친구들이 없어요.</p>
          </div>
        ) : (
          <div className="flex flex-wrap justify-start content-start gap-4">
            {collectedGgomuls.map((ggomul, index) => (
              <motion.div
                key={ggomul.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 0.6 }} // 작게 표시
                transition={{ 
                  type: "spring", 
                  stiffness: 260, 
                  damping: 20, 
                  delay: index * 0.03 
                }}
                whileHover={{ 
                  scale: 0.7, 
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.2 } 
                }}
                className="relative group flex flex-col items-center w-16 h-16"
              >
                <div className="filter drop-shadow-sm cursor-pointer">
                  {ANIMAL_INFO[ggomul.type as GgomulType]?.component}
                </div>
                {/* Tooltip on Hover */}
                <div className="opacity-0 group-hover:opacity-100 absolute -bottom-2 bg-gray-900/70 text-white text-[8px] px-2 py-0.5 rounded-full whitespace-nowrap transition-opacity pointer-events-none font-bold z-20">
                  {ggomul.name}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Simple Footer Count */}
      <div className="py-6 flex justify-center items-center gap-2">
        <span className="text-[11px] font-black text-pink-300 uppercase tracking-widest">Collection</span>
        <div className="w-1 h-1 rounded-full bg-pink-100" />
        <p className="text-[12px] text-gray-500 font-bold">총 {collectedGgomuls.length}마리</p>
      </div>
    </div>
  );
};

export default CollectionView;
