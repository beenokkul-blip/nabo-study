
export interface JapaneseItem {
  id: string;
  kanji: string;
  furigana: string;
  meaning: string;
  explanation: string;
  category: '단어' | '문법';
  exampleSentence: string; // 추가: 일본어 예문 (후리가나 포함)
  exampleMeaning: string;  // 추가: 한국어 해석
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export enum GgomulType {
  EGG = '알',
  CAT = '고양이',
  CAPYBARA = '카피바라',
  RABBIT = '토끼',
  CHICK = '병아리',
  PANDA = '판다',
  HAMSTER = '햄스터'
}

export interface CollectedGgomul {
  id: string;
  name: string;
  type: GgomulType;
  collectedAt: number;
  emoji: string;
}

export interface UserState {
  points: number;
  totalPoints: number;
  collectedGgomuls: CollectedGgomul[];
  currentGgomulLevel: number; // 0 to 10 for egg to hatch
  lastUpdated?: string; // YYYY-MM-DD 형식으로 저장
}

export type TabType = 'home' | 'study' | 'quiz' | 'collection';
