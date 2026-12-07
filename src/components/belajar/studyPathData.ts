import { StudyModuleId, UserProgress } from '../../types';

import { resolveKanaCompletion } from '../../utils/progressMetrics';

export type PathNodeStatus = 'completed' | 'active' | 'upcoming';

export interface StudyPathTotalCounts {
  kanji: number;
  vocab: number;
  grammar: number;
  situasi: number;
}

export interface StudyPathNodeData {
  id: StudyModuleId;
  char: string;
  title: string;
  subtitle: string;
  progressText: string;
  ariaLabel: string;
  isCompleted: boolean;
  status: PathNodeStatus;
}

const MODULE_ORDER: StudyModuleId[] = [
  'hiragana',
  'katakana',
  'kanji',
  'vocabulary',
  'grammar',
  'situasi',
];

export function buildStudyPathNodes(
  progress: UserProgress,
  totalCounts: StudyPathTotalCounts
): { nodes: StudyPathNodeData[]; activeNode: StudyPathNodeData; activeIndex: number } {
  const completedSituasiCount = progress.situasiProgress
    ? Object.values(progress.situasiProgress).filter((e) => Boolean(e?.quizCompleted)).length
    : 0;

  const { hiraganaCompleted, katakanaCompleted } = resolveKanaCompletion(progress);
  const kanjiCompleted =
    totalCounts.kanji > 0 && progress.masteredKanji.length >= totalCounts.kanji;
  const vocabCompleted =
    totalCounts.vocab > 0 && progress.masteredVocab.length >= totalCounts.vocab;
  const grammarCompleted =
    totalCounts.grammar > 0 && progress.completedGrammar.length >= totalCounts.grammar;
  const situasiCompleted =
    totalCounts.situasi > 0 && completedSituasiCount >= totalCounts.situasi;

  const baseItems: Array<Omit<StudyPathNodeData, 'status'>> = [
    {
      id: 'hiragana',
      char: 'あ',
      title: 'Hiragana',
      subtitle: 'Aksara Dasar',
      progressText: hiraganaCompleted ? 'selesai' : 'belum mulai',
      ariaLabel: `Hiragana, Aksara Dasar, ${hiraganaCompleted ? 'selesai' : 'belum mulai'}`,
      isCompleted: hiraganaCompleted,
    },
    {
      id: 'katakana',
      char: 'ア',
      title: 'Katakana',
      subtitle: 'Kata Serapan',
      progressText: katakanaCompleted ? 'selesai' : 'belum mulai',
      ariaLabel: `Katakana, Kata Serapan, ${katakanaCompleted ? 'selesai' : 'belum mulai'}`,
      isCompleted: katakanaCompleted,
    },
    {
      id: 'kanji',
      char: '漢',
      title: 'Kanji N5–N3',
      subtitle: 'Aksara & Bacaan',
      progressText: `${progress.masteredKanji.length} / ${totalCounts.kanji} dikuasai`,
      ariaLabel: `Kanji N5 sampai N3, ${progress.masteredKanji.length} dari ${totalCounts.kanji} dikuasai`,
      isCompleted: kanjiCompleted,
    },
    {
      id: 'vocabulary',
      char: '言',
      title: 'Kotoba',
      subtitle: 'Kosakata',
      progressText: `${progress.masteredVocab.length} / ${totalCounts.vocab} dikuasai`,
      ariaLabel: `Kotoba, ${progress.masteredVocab.length} dari ${totalCounts.vocab} dikuasai`,
      isCompleted: vocabCompleted,
    },
    {
      id: 'grammar',
      char: '文',
      title: 'Bunpou',
      subtitle: 'Tata Bahasa',
      progressText: `${progress.completedGrammar.length} / ${totalCounts.grammar} dipahami`,
      ariaLabel: `Bunpou, ${progress.completedGrammar.length} dari ${totalCounts.grammar} dipahami`,
      isCompleted: grammarCompleted,
    },
    {
      id: 'situasi',
      char: '話',
      title: 'Situasi Nyata',
      subtitle: 'Belajar lewat situasi nyata',
      progressText: `${completedSituasiCount} / ${totalCounts.situasi} selesai`,
      ariaLabel: `Situasi Nyata, Belajar lewat situasi nyata, ${completedSituasiCount} dari ${totalCounts.situasi} selesai`,
      isCompleted: situasiCompleted,
    },
  ];

  // Resolve active node:
  // 1) Last opened study module if it is still incomplete
  // 2) If last opened module is completed, pick the next incomplete module along the path
  // 3) Otherwise fallback to the first incomplete module (or final node if all completed)
  let activeIndex = -1;
  const lastId = progress.lastStudiedModule;
  if (lastId && MODULE_ORDER.includes(lastId)) {
    const lastIdx = baseItems.findIndex((item) => item.id === lastId);
    if (lastIdx !== -1) {
      if (!baseItems[lastIdx].isCompleted) {
        activeIndex = lastIdx;
      } else {
        const nextIncompleteAfterLast = baseItems.findIndex(
          (item, idx) => idx > lastIdx && !item.isCompleted
        );
        if (nextIncompleteAfterLast !== -1) {
          activeIndex = nextIncompleteAfterLast;
        }
      }
    }
  }

  if (activeIndex === -1) {
    activeIndex = baseItems.findIndex((item) => !item.isCompleted);
  }
  if (activeIndex === -1) {
    activeIndex = baseItems.length - 1;
  }

  const nodes: StudyPathNodeData[] = baseItems.map((item, idx) => {
    const status: PathNodeStatus =
      idx === activeIndex
        ? 'active'
        : item.isCompleted
        ? 'completed'
        : 'upcoming';

    const displayProgress =
      status === 'active'
        ? item.id === 'hiragana' || item.id === 'katakana'
          ? `${item.subtitle}, lanjut di sini`
          : `${item.progressText.replace(/ (dikuasai|dipahami|selesai)$/, '')}, lanjut di sini`
        : item.progressText;

    return {
      ...item,
      progressText: displayProgress,
      ariaLabel:
        status === 'active' ? `${item.ariaLabel}, lanjut di sini` : item.ariaLabel,
      status,
    };
  });

  return {
    nodes,
    activeNode: nodes[activeIndex],
    activeIndex,
  };
}
