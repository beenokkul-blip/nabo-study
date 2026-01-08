
import React from 'react';
import { motion } from 'framer-motion';

// 공통 컨테이너 스타일
const IllustrationWrapper = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    {children}
  </div>
);

export const EggIllustration = () => (
  <IllustrationWrapper className="w-24 h-32">
    <motion.div
      animate={{ y: [0, -5, 0], rotate: [0, -1, 1, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="w-full h-full magic-egg rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] relative flex items-center justify-center overflow-hidden"
    >
      <div className="absolute top-3 left-5 w-6 h-6 bg-white/60 rounded-full blur-[2px]" />
      <div className="flex flex-col items-center gap-1 mt-4">
        <div className="flex gap-4">
          <div className="w-1.5 h-1.5 bg-pink-300 rounded-full" />
          <div className="w-1.5 h-1.5 bg-pink-300 rounded-full" />
        </div>
        <div className="w-3 h-1 bg-pink-200 rounded-full opacity-60" />
      </div>
    </motion.div>
  </IllustrationWrapper>
);

export const CatIllustration = () => (
  <IllustrationWrapper className="w-24 h-24">
    <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 3, repeat: Infinity }} className="relative flex items-center justify-center">
      {/* Ears */}
      <div className="absolute top-0 left-2 w-6 h-7 bg-orange-200 rounded-t-full rotate-[-15deg] border-2 border-orange-300" />
      <div className="absolute top-0 right-2 w-6 h-7 bg-orange-200 rounded-t-full rotate-[15deg] border-2 border-orange-300" />
      {/* Face (Head) - Adjusted to be rounder to avoid 'squashed' look */}
      <div className="w-20 h-20 bg-orange-100 rounded-[45%] border-2 border-orange-200 relative overflow-hidden flex flex-col items-center justify-center gap-1 shadow-inner z-10">
        <div className="flex gap-6 mt-1">
          <motion.div animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }} className="w-2 h-2 bg-gray-700 rounded-full" />
          <motion.div animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }} className="w-2 h-2 bg-gray-700 rounded-full" />
        </div>
        <div className="w-2 h-1 bg-pink-300 rounded-full" />
        <div className="flex gap-1 -mt-1 opacity-40">
           <div className="w-3 h-0.5 bg-gray-400 rotate-[10deg]" />
           <div className="w-3 h-0.5 bg-gray-400 rotate-[-10deg]" />
        </div>
        {/* Blushes */}
        <div className="absolute flex justify-between w-full px-3 bottom-6">
           <div className="w-3 h-2 bg-pink-200/40 rounded-full blur-[1px]" />
           <div className="w-3 h-2 bg-pink-200/40 rounded-full blur-[1px]" />
        </div>
      </div>
    </motion.div>
  </IllustrationWrapper>
);

export const CapybaraIllustration = () => (
  <IllustrationWrapper className="w-24 h-24">
    <motion.div animate={{ y: [0, -2, 0] }} transition={{ duration: 5, repeat: Infinity }} className="relative flex flex-col items-center">
      {/* Orange on head */}
      <div className="absolute -top-4 w-5 h-5 bg-orange-400 rounded-full border-2 border-orange-500 z-20">
        <div className="absolute top-0 right-1 w-1 h-2 bg-green-600 rounded-full rotate-45" />
      </div>
      {/* Face */}
      <div className="w-22 h-16 bg-[#A67C52] rounded-[30%_30%_40%_40%] border-2 border-[#8B5E3C] relative flex flex-col items-center justify-center shadow-lg">
        <div className="flex gap-8 mb-1">
          <div className="w-2.5 h-1 bg-gray-900 rounded-full opacity-80" />
          <div className="w-2.5 h-1 bg-gray-900 rounded-full opacity-80" />
        </div>
        <div className="w-4 h-2 bg-[#8B5E3C] rounded-full opacity-40" />
      </div>
    </motion.div>
  </IllustrationWrapper>
);

export const RabbitIllustration = () => (
  <IllustrationWrapper className="w-24 h-24">
    <motion.div className="relative flex flex-col items-center">
      <div className="flex gap-4 -mb-4">
        <motion.div animate={{ rotate: [5, 15, 5] }} transition={{ duration: 3, repeat: Infinity }} className="w-5 h-12 bg-white rounded-full border-2 border-pink-100" />
        <motion.div animate={{ rotate: [-5, -15, -5] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className="w-5 h-12 bg-white rounded-full border-2 border-pink-100" />
      </div>
      <div className="w-18 h-16 bg-white rounded-full border-2 border-pink-50 relative flex flex-col items-center justify-center shadow-sm">
        <div className="flex gap-5 mb-1">
          <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
          <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
        </div>
        <div className="w-2 h-2 bg-pink-200 rounded-full blur-[1px]" />
      </div>
    </motion.div>
  </IllustrationWrapper>
);

export const ChickIllustration = () => (
  <IllustrationWrapper className="w-20 h-20">
    <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-16 h-16 bg-yellow-200 rounded-full border-2 border-yellow-300 relative flex flex-col items-center justify-center shadow-inner">
      <div className="flex gap-4 mb-1">
        <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
        <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
      </div>
      <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-orange-400" />
      <div className="absolute -left-2 w-4 h-4 bg-yellow-100 rounded-full rotate-[-45deg] border-l-2 border-yellow-200" />
      <div className="absolute -right-2 w-4 h-4 bg-yellow-100 rounded-full rotate-[45deg] border-r-2 border-yellow-200" />
    </motion.div>
  </IllustrationWrapper>
);

export const PandaIllustration = () => (
  <IllustrationWrapper className="w-24 h-24">
     <div className="relative">
        <div className="absolute -top-1 -left-1 w-6 h-6 bg-gray-800 rounded-full" />
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-gray-800 rounded-full" />
        <div className="w-20 h-18 bg-white border-2 border-gray-200 rounded-[45%] relative flex flex-col items-center justify-center overflow-hidden">
           <div className="flex gap-4">
              <div className="w-6 h-8 bg-gray-800 rounded-full rotate-12 flex items-center justify-center">
                 <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <div className="w-6 h-8 bg-gray-800 rounded-full -rotate-12 flex items-center justify-center">
                 <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
           </div>
           <div className="w-2 h-1.5 bg-gray-800 rounded-full mt-1" />
        </div>
     </div>
  </IllustrationWrapper>
);

export const HamsterIllustration = () => (
  <IllustrationWrapper className="w-20 h-20">
    <div className="w-18 h-18 bg-orange-50 rounded-[40%] border-2 border-orange-100 relative flex flex-col items-center justify-center">
       <div className="absolute -top-1 left-2 w-4 h-4 bg-orange-100 rounded-full" />
       <div className="absolute -top-1 right-2 w-4 h-4 bg-orange-100 rounded-full" />
       <div className="flex gap-6 mb-1">
          <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
          <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
       </div>
       <div className="flex gap-8 absolute">
          <div className="w-4 h-4 bg-pink-100 rounded-full blur-[2px] opacity-60" />
          <div className="w-4 h-4 bg-pink-100 rounded-full blur-[2px] opacity-60" />
       </div>
       <div className="w-2 h-1 bg-pink-300 rounded-full" />
    </div>
  </IllustrationWrapper>
);

export const SparkleIllustration = ({ className = "" }: { className?: string }) => (
  <motion.svg 
    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 180] }} 
    transition={{ duration: 2, repeat: Infinity }}
    className={`w-5 h-5 text-yellow-400 ${className}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M12 2L14.5 9H22L16 14L18.5 21L12 17L5.5 21L8 14L2 9H9.5L12 2Z" />
  </motion.svg>
);

export const HeartIllustration = ({ className = "" }: { className?: string }) => (
  <motion.svg 
    animate={{ scale: [1, 1.1, 1] }} 
    transition={{ duration: 0.8, repeat: Infinity }}
    className={`w-5 h-5 text-pink-400 ${className}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </motion.svg>
);
