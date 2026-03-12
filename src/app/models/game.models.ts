export interface WordPair {
  english: string;
  hebrew: string;
}

export interface Card {
  id: number;
  pairId: number;
  text: string;
  language: 'english' | 'hebrew';
  isFlipped: boolean;
  isMatched: boolean;
}

export interface Player {
  name: string;
  score: number;
  matches: number;
}

export const WORD_PAIRS: WordPair[] = [
  { english: 'Cat', hebrew: 'חתול' },
  { english: 'Dog', hebrew: 'כלב' },
  { english: 'Sun', hebrew: 'שמש' },
  { english: 'Moon', hebrew: 'ירח' },
  { english: 'Tree', hebrew: 'עץ' },
  { english: 'House', hebrew: 'בית' },
  { english: 'Water', hebrew: 'מים' },
  { english: 'Apple', hebrew: 'תפוח' },
  { english: 'Fish', hebrew: 'דג' },
  { english: 'Book', hebrew: 'ספר' },
  { english: 'Car', hebrew: 'מכונית' },
  { english: 'Bird', hebrew: 'ציפור' },
];
