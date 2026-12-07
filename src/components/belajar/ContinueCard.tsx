import React from 'react';
import { ArrowRight } from 'lucide-react';
import { StudyModuleId } from '../../types';
import { StudyPathNodeData } from './studyPathData';

interface ContinueCardProps {
  activeNode: StudyPathNodeData;
  onContinue: (id: StudyModuleId) => void;
}

export const ContinueCard: React.FC<ContinueCardProps> = ({
  activeNode,
  onContinue,
}) => {
  return (
    <section aria-label="Lanjutkan belajar">
      <button
        type="button"
        onClick={() => onContinue(activeNode.id)}
        className="group w-full rounded-2xl bg-[#16264a] border border-[#2a3d6b] hover:border-[#e5365a]/70 p-4 text-left flex items-center justify-between gap-3 shadow-sm transition-all duration-200 ease-out active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5365a]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-full bg-[#0f1a33] border-2 border-[#e5365a] flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:scale-105">
            <span className="font-jp text-xl font-semibold text-[#F4F1EB] leading-none">
              {activeNode.char}
            </span>
          </div>

          <div className="min-w-0">
            <span className="block text-[11px] font-medium text-[#f47c95] leading-tight">
              Lanjutkan
            </span>
            <span className="block text-[15px] font-semibold text-[#F4F1EB] truncate leading-snug mt-0.5">
              {activeNode.title}
            </span>
            <span className="block text-[12px] text-[#9AAAC5] truncate tabular-nums">
              {activeNode.subtitle} · {activeNode.progressText}
            </span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#e5365a] group-hover:bg-[#d1294c] text-white text-xs font-semibold shrink-0 transition-colors duration-200">
          <span>Buka</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </button>
    </section>
  );
};
