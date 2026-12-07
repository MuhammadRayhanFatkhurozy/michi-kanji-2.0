import React from 'react';
import { StudyModuleId } from '../../types';
import { StudyPathNodeData } from './studyPathData';

interface PathNodeProps {
  node: StudyPathNodeData;
  side: 'left' | 'right';
  xPercent: number;
  yPx: number;
  isActivePulsing: boolean;
  initialHidden: boolean;
  onSelect: (id: StudyModuleId) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
  circleRef?: (el: HTMLSpanElement | null) => void;
  labelRef?: (el: HTMLSpanElement | null) => void;
}

export const PathNode: React.FC<PathNodeProps> = ({
  node,
  side,
  xPercent,
  yPx,
  isActivePulsing,
  initialHidden,
  onSelect,
  buttonRef,
  circleRef,
  labelRef,
}) => {
  const isLeft = side === 'left';
  const isActive = node.status === 'active';
  const isCompleted = node.status === 'completed';

  const circleBorderClass = isActive
    ? 'border-[3px] border-[#e5365a] bg-[#16264a] shadow-[0_0_24px_rgba(229,54,90,0.28)]'
    : isCompleted
    ? 'border-[2.5px] border-[#E2B957] bg-[#16264a] shadow-[0_4px_16px_rgba(226,185,87,0.16)]'
    : 'border-2 border-[#2a3d6b] bg-[#16264a]';

  const subTextColorClass = isActive
    ? 'text-[#f47c95]'
    : isCompleted
    ? 'text-[#E2B957]'
    : 'text-[#8DA2C4]';

  const circleSizeClass = isActive ? 'w-[68px] h-[68px]' : 'w-[58px] h-[58px]';
  const charSizeClass = isActive ? 'text-[26px]' : 'text-[22px]';

  return (
    <div
      className="absolute inset-x-0 pointer-events-none"
      style={{ top: `${yPx}px` }}
    >
      {/* Interactive Node Button anchored at exact SVG node coordinate */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onSelect(node.id)}
        aria-label={node.ariaLabel}
        style={{ left: `${xPercent}%` }}
        className="group pointer-events-auto absolute top-0 -translate-x-1/2 -translate-y-1/2 min-w-[68px] min-h-[68px] flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5365a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1a33] active:scale-95 transition-transform duration-200 ease-out"
      >
        {/* Subtle pulsing outer ring on active node once entrance timeline completes */}
        {isActive && (
          <span
            aria-hidden="true"
            className={`absolute w-[68px] h-[68px] rounded-full border-2 border-[#e5365a]/70 pointer-events-none ${
              isActivePulsing ? 'animate-study-node-pulse motion-reduce:animate-none' : 'opacity-0'
            }`}
          />
        )}

        {/* Animated Node Circle */}
        <span
          ref={circleRef}
          style={
            initialHidden
              ? { opacity: 0, transform: 'scale(0.6)' }
              : { opacity: 1, transform: 'scale(1)' }
          }
          className={`relative flex items-center justify-center rounded-full ${circleSizeClass} ${circleBorderClass} group-hover:scale-105 transition-transform duration-200 ease-out will-change-transform`}
        >
          <span
            className={`font-jp font-semibold leading-none text-[#F4F1EB] select-none ${charSizeClass}`}
          >
            {node.char}
          </span>
        </span>
      </button>

      {/* Side Label facing center of roadmap */}
      <span
        ref={labelRef}
        onClick={() => onSelect(node.id)}
        style={{
          opacity: initialHidden ? 0 : 1,
          transform: initialHidden
            ? `translate3d(${isLeft ? '-8px' : '8px'}, 0, 0)`
            : 'translate3d(0, 0, 0)',
          ...(isLeft
            ? { left: `calc(${xPercent}% + 44px)`, right: '14px' }
            : { left: '14px', right: `calc(${100 - xPercent}% + 44px)` }),
        }}
        className={`pointer-events-auto absolute top-0 -translate-y-1/2 flex flex-col justify-center cursor-pointer select-none will-change-transform ${
          isLeft ? 'items-start text-left' : 'items-end text-right'
        }`}
      >
        <span className="text-[14px] sm:text-[15px] font-semibold leading-snug text-[#F4F1EB] tracking-tight">
          {node.title}
        </span>
        {node.id === 'situasi' && node.status !== 'active' && (
          <span className="text-[11px] leading-tight text-[#9AAAC5]">
            {node.subtitle}
          </span>
        )}
        <span
          className={`text-[11.5px] sm:text-[12px] font-medium leading-snug tabular-nums mt-0.5 ${subTextColorClass}`}
        >
          {node.progressText}
        </span>
      </span>
    </div>
  );
};
