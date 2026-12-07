/**
 * Core type definitions for Kanji Michi (漢字道)
 */

export type JLPTLevel = 'N5' | 'N4' | 'N3';

export type KanaType = 'hiragana' | 'katakana';
export type KanaCategory = 'gojuon' | 'dakuten' | 'handakuten' | 'youon' | 'sokuon';

export interface KanaCharacter {
  char: string;
  romaji: string;
  type: KanaType;
  category: KanaCategory;
  row?: string; // a, ka, sa, etc.
  strokeCount: number;
  strokeSteps?: string[]; // stroke guide description or hints
  exampleWord: string;
  exampleReading: string;
  exampleMeaningId: string; // Indonesian meaning
  audioText: string;
  mnemonic?: string;
  commonMistake?: string;
}

export interface KanjiItem {
  id: string;
  kanji: string;
  level: JLPTLevel;
  meaningId: string; // Indonesian meaning
  onyomi: string[];
  kunyomi: string[];
  primaryReading?: string; // Pure kana for primary audio pronunciation
  cleanOnyomi?: string; // Clean kana string for Onyomi audio
  cleanKunyomi?: string; // Clean kana string for Kunyomi audio
  strokeCount: number;
  radical: string;
  radicalName: string;
  strokeOrderGuide: string[]; // steps e.g. "Garis horizontal atas", "Garis vertikal tengah"
  examples: {
    word: string;
    reading: string;
    meaningId: string;
  }[];
  sentences: {
    japanese: string;
    furigana: string;
    romaji: string;
    indonesian: string;
  }[];
  relatedKanji?: string[];
}

export type VocabCategory =
  | 'jlpt-n5'
  | 'jlpt-n4'
  | 'jlpt-n3'
  | 'percakapan-harian'
  | 'makanan-restoran'
  | 'transportasi'
  | 'belanja'
  | 'dunia-kerja'
  | 'kesehatan'
  | 'budaya-jepang'
  | 'kaigo';

export interface VocabItem {
  id: string;
  kanji?: string;
  hiragana: string;
  romaji: string;
  meaningId: string; // Indonesian
  category: VocabCategory;
  level?: JLPTLevel;
  partOfSpeech: 'noun' | 'verb' | 'i-adjective' | 'na-adjective' | 'adverb' | 'expression' | 'particle';
  sentence: {
    japanese: string;
    furigana: string;
    romaji: string;
    indonesian: string;
  };
}

export interface GrammarPoint {
  id: string;
  title: string;
  pattern: string;
  level: JLPTLevel;
  meaningId: string; // Indonesian
  explanationId: string; // Indonesian detailed explanation
  whenToUse: string; // Kapan digunakan
  structure: string[]; // Formula pola kalimat e.g. "KB1 は KB2 です"
  examples: {
    japanese: string;
    furigana: string;
    romaji: string;
    indonesian: string;
    type: 'positive' | 'negative' | 'question';
  }[];
  commonMistakes: string;
  exercises: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }[];
}

export interface DialogueLine {
  speaker: string;
  japanese: string;
  furigana: string;
  romaji: string;
  indonesian: string;
}

export interface SituasiVocabItem {
  kanji: string;
  kana: string;
  romaji: string;
  id: string;
}

export interface SituasiGrammarExample {
  ja: string;
  kana: string;
  id: string;
  audio?: string;
}

export interface SituasiGrammarItem {
  pattern: string;
  explain: string;
  examples: SituasiGrammarExample[];
}

export interface SituasiDialogueLine {
  speaker: string;
  speakerRole: 'A' | 'B';
  ja: string;
  kana: string;
  romaji: string;
  id: string;
  audio?: string;
}

export type SituasiQuizQuestion =
  | {
      type: 'multiple-choice';
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    }
  | {
      type: 'sentence-order';
      prompt: string;
      tokens: string[];
      correctTokens: string[];
      translationId: string;
      explanation: string;
    };

export interface SituasiPhraseItem {
  ja: string;
  kana: string;
  romaji: string;
  id: string;
}

export interface SituasiItem {
  id: string;
  order: number;
  title: string;
  level: 'N5' | 'N4';
  icon: string;
  goal: string;
  vocab: SituasiVocabItem[];
  grammar: SituasiGrammarItem[];
  dialogue: SituasiDialogueLine[];
  quiz: SituasiQuizQuestion[];
  phrases: SituasiPhraseItem[];
  reviewed: boolean;
}

export interface SituasiProgressEntry {
  dialogueRead: boolean;
  quizCompleted: boolean;
  quizScore?: number;
  completedAt?: string;
}

export interface ListeningItem {
  id: string;
  title: string;
  scenario: string;
  level: JLPTLevel | 'A1' | 'A2';
  audioSpeedOptions: number[];
  audioAssetUrl?: string; // e.g. sample audio
  dialogue: DialogueLine[];
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  shadowingTips: string;
}

export interface SpeakingItem {
  id: string;
  category: string;
  level: JLPTLevel | 'A1' | 'A2';
  sentence: string;
  furigana: string;
  romaji: string;
  meaningId: string;
  context: string;
  pronunciationNotes: string;
}

export interface JLPTQuestion {
  id: string;
  level: JLPTLevel;
  category: 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening';
  prompt: string;
  readingPassage?: string;
  listeningScript?: string;
  options: string[];
  correctIndex: number;
  explanationId: string; // Penjelasan dalam Bahasa Indonesia
}

export interface FlashcardItem {
  id: string;
  type: 'vocab' | 'kanji';
  frontJapanese: string;
  frontSub?: string; // reading or onyxomi/kunyomi
  backIndonesian: string;
  exampleSentence?: string;
  level?: string;
  deckName: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string; // ISO date string
  status: 'new' | 'learning' | 'mastered' | 'difficult';
  lastReviewedAt?: string;
}

export type StudyModuleId =
  | 'hiragana'
  | 'katakana'
  | 'kanji'
  | 'vocabulary'
  | 'grammar'
  | 'situasi';

export interface DailyActivityEntry {
  cardsCount: number;
  studyMinutes: number;
}

export type PracticeType = 'listening' | 'speaking' | 'jlpt' | 'situasi';

export interface LastPracticeActivity {
  type: PracticeType;
  itemId: string;
  title: string;
  position: number;
  total: number;
  positionLabel: string;
  completed: boolean;
  updatedAt: string;
  resumeMeta?: {
    listeningScenarioId?: string;
    listeningLineIndex?: number;
    speakingItemId?: string;
    situasiId?: string;
    situasiTab?: 'dialog' | 'vocab' | 'grammar' | 'quiz';
    jlptLevel?: JLPTLevel;
    jlptCategory?: 'ALL' | 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening';
    hasActiveJlptDraft?: boolean;
  };
}

export interface PracticeResumeRequest {
  requestId: number;
  type: PracticeType;
  resumeMeta: NonNullable<LastPracticeActivity['resumeMeta']>;
}

export interface DailyMissionsProgress {
  date: string; // Local YYYY-MM-DD
  listenCount: number;
  speakCount: number;
  quizCount: number;
  countedEventKeys: string[];
}

export interface UserProgress {
  userLevel: JLPTLevel;
  streakDays: number;
  lastActiveDate: string;
  totalStudyMinutes: number;
  completedLessons?: string[]; // Legacy field kept optional for safe migration only
  situasiProgress?: Record<string, SituasiProgressEntry>;
  dailyActivityLog?: Record<string, DailyActivityEntry>; // Keyed by local YYYY-MM-DD
  hiraganaQuizPassed?: boolean;
  katakanaQuizPassed?: boolean;
  hiraganaCompleted?: boolean;
  katakanaCompleted?: boolean;
  lastPracticeActivity?: LastPracticeActivity;
  dailyMissions?: DailyMissionsProgress;
  masteredVocab: string[]; // vocab ids
  masteredKanji: string[]; // kanji ids
  completedGrammar: string[]; // grammar ids
  bookmarkedVocab: string[];
  bookmarkedKanji: string[];
  bookmarkedGrammar: string[];
  lastStudiedModule?: StudyModuleId;
  visitedStudyModules?: StudyModuleId[];
  dailyGoal: {
    vocabTarget: number;
    grammarTarget: number;
    studyMinutesTarget: number;
    quizTarget: number;
  };
  dailyTodayStats: {
    date: string;
    vocabLearned: number;
    grammarLearned: number;
    minutesSpent: number;
    quizzesCompleted: number;
    shadowingDone: boolean;
  };
  jlptTestHistory: {
    id: string;
    date: string;
    level: JLPTLevel;
    score: number;
    total: number;
    percentage: number;
    categoryScores: Record<string, { correct: number; total: number }>;
  }[];
  dailyRoutineLog: {
    date: string;
    step1VocabNew: boolean;
    step2VocabReview: boolean;
    step3Grammar: boolean;
    step4Kanji: boolean;
    step5Listening: boolean;
    step6Shadowing: boolean;
    step7QuizScore: number; // out of 5
    completedAt?: string;
  }[];
}

export type PageId =
  | 'dashboard'
  | 'belajar'
  | 'praktik'
  | 'hiragana'
  | 'katakana'
  | 'kanji'
  | 'vocabulary'
  | 'grammar'
  | 'situasi'
  | 'listening'
  | 'speaking'
  | 'jlpt'
  | 'flashcards'
  | 'progress'
  | 'settings'
  | 'about';
