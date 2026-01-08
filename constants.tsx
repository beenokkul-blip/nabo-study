
import React from 'react';
import { JapaneseItem, GgomulType } from './types';
import * as Illustrations from './components/Illustrations';

export const COLORS = {
  primary: '#FDA4AF', // Light Pink
  secondary: '#DDD6FE', // Light Purple
  background: '#FFFFFF',
  text: '#4B5563',
};

export const INITIAL_LESSONS: JapaneseItem[] = [
  {
    id: '1',
    kanji: '愛',
    furigana: 'あい',
    meaning: '사랑',
    explanation: '남을 아끼고 정을 베푸는 따뜻한 마음을 뜻합니다.',
    category: '단어',
    exampleSentence: '家族(かぞく)への愛(あい)은深(ふか)いです。',
    exampleMeaning: '가족에 대한 사랑은 깊습니다.'
  },
  {
    id: '2',
    kanji: '空',
    furigana: 'そら',
    meaning: '하늘',
    explanation: '지상 위로 펼쳐진 무한한 공간을 의미하며, 훈독으로 "そら"라고 읽습니다.',
    category: '단어',
    exampleSentence: '今日(きょう)の空(そら)은とても青(あお)いです。',
    exampleMeaning: '오늘의 하늘은 매우 파랗습니다.'
  }
];

export const ANIMAL_INFO: Record<GgomulType, { component: React.ReactNode; color: string }> = {
  [GgomulType.EGG]: { component: <Illustrations.EggIllustration />, color: 'bg-gray-100' },
  [GgomulType.CAT]: { component: <Illustrations.CatIllustration />, color: 'bg-orange-100' },
  [GgomulType.CAPYBARA]: { component: <Illustrations.CapybaraIllustration />, color: 'bg-amber-100' },
  [GgomulType.RABBIT]: { component: <Illustrations.RabbitIllustration />, color: 'bg-pink-100' },
  [GgomulType.CHICK]: { component: <Illustrations.ChickIllustration />, color: 'bg-yellow-100' },
  [GgomulType.PANDA]: { component: <Illustrations.PandaIllustration />, color: 'bg-gray-200' },
  [GgomulType.HAMSTER]: { component: <Illustrations.HamsterIllustration />, color: 'bg-orange-50' },
};
