import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { StudyModuleId } from '../../types';
import { PathNode } from './PathNode';
import { SakuraBackdrop } from './SakuraBackdrop';
import { StudyPathNodeData } from './studyPathData';

interface StudyPathProps {
  nodes: StudyPathNodeData[];
  activeIndex: number;
  onSelectNode: (id: StudyModuleId) => void;
}

const VIEWBOX_WIDTH = 360;
const LEFT_X_PCT = 27;
const RIGHT_X_PCT = 73;
const LEFT_X = (VIEWBOX_WIDTH * LEFT_X_PCT) / 100;
const RIGHT_X = (VIEWBOX_WIDTH * RIGHT_X_PCT) / 100;
const TOP_PAD = 58;
const ROW_STEP = 128;
const BOTTOM_PAD = 58;

const STEP_INTERVAL_MS = 420;
const NODE_ANIM_DURATION_MS = 350;
const LABEL_DELAY_OFFSET_MS = 100;
const LABEL_ANIM_DURATION_MS = 250;
const SEGMENT_DELAY_OFFSET_MS = 100;
const SEGMENT_ANIM_DURATION_MS = 450;

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const StudyPath: React.FC<StudyPathProps> = ({
  nodes,
  activeIndex,
  onSelectNode,
}) => {
  const uid = useId().replace(/:/g, '');
  const [prefersReduced] = useState<boolean>(() => getPrefersReducedMotion());
  const [isTimelineComplete, setIsTimelineComplete] = useState<boolean>(() =>
    getPrefersReducedMotion()
  );

  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const circleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const maskPathRefs = useRef<Array<SVGPathElement | null>>([]);

  const nodeCount = nodes.length;
  const totalHeight =
    TOP_PAD + Math.max(0, nodeCount - 1) * ROW_STEP + BOTTOM_PAD;

  const coords = nodes.map((_, idx) => {
    const side: 'left' | 'right' = idx % 2 === 0 ? 'left' : 'right';
    const xPct = side === 'left' ? LEFT_X_PCT : RIGHT_X_PCT;
    const x = side === 'left' ? LEFT_X : RIGHT_X;
    const y = TOP_PAD + idx * ROW_STEP;
    return { side, xPct, x, y };
  });

  const segments = nodes.slice(0, -1).map((node, idx) => {
    const start = coords[idx];
    const end = coords[idx + 1];
    const midY = (start.y + end.y) / 2;
    const d = `M ${start.x} ${start.y} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y}`;
    const isPassed = node.isCompleted && idx < activeIndex;
    return { d, isPassed };
  });

  // Measure each SVG path segment with getTotalLength() and run synchronized WAAPI timeline
  useLayoutEffect(() => {
    const animations: Animation[] = [];
    let completionTimer: number | undefined;
    let cancelled = false;

    const segmentLengths = segments.map((_, idx) => {
      const el = maskPathRefs.current[idx];
      if (!el) return 0;
      const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 200;
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = prefersReduced ? '0' : `${len}`;
      return len;
    });

    if (prefersReduced) {
      nodes.forEach((_, idx) => {
        const circleEl = circleRefs.current[idx];
        const labelEl = labelRefs.current[idx];
        if (circleEl) {
          circleEl.style.opacity = '1';
          circleEl.style.transform = 'scale(1)';
        }
        if (labelEl) {
          labelEl.style.opacity = '1';
          labelEl.style.transform = 'translate3d(0, 0, 0)';
        }
      });
      setIsTimelineComplete(true);
      return;
    }

    setIsTimelineComplete(false);

    const scheduleAnimation = (
      el: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
      onDone: () => void
    ) => {
      if (!el || cancelled) return;
      if (typeof (el as HTMLElement).animate === 'function') {
        const anim = (el as HTMLElement).animate(keyframes, {
          ...options,
          fill: 'both',
        });
        anim.onfinish = () => {
          if (!cancelled) onDone();
        };
        animations.push(anim);
      } else {
        onDone();
      }
    };

    nodes.forEach((_, idx) => {
      const tNode = idx * STEP_INTERVAL_MS;
      const tLabel = tNode + LABEL_DELAY_OFFSET_MS;
      const side = idx % 2 === 0 ? 'left' : 'right';
      const labelStartX = side === 'left' ? '-8px' : '8px';

      const circleEl = circleRefs.current[idx];
      scheduleAnimation(
        circleEl,
        [
          { opacity: 0, transform: 'scale(0.6)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        {
          delay: tNode,
          duration: NODE_ANIM_DURATION_MS,
          easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        },
        () => {
          if (circleEl) {
            circleEl.style.opacity = '1';
            circleEl.style.transform = 'scale(1)';
          }
        }
      );

      const labelEl = labelRefs.current[idx];
      scheduleAnimation(
        labelEl,
        [
          { opacity: 0, transform: `translate3d(${labelStartX}, 0, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        {
          delay: tLabel,
          duration: LABEL_ANIM_DURATION_MS,
          easing: 'ease-out',
        },
        () => {
          if (labelEl) {
            labelEl.style.opacity = '1';
            labelEl.style.transform = 'translate3d(0, 0, 0)';
          }
        }
      );

      if (idx < segments.length) {
        const tSeg = tNode + SEGMENT_DELAY_OFFSET_MS;
        const len = segmentLengths[idx];
        const maskEl = maskPathRefs.current[idx];
        scheduleAnimation(
          maskEl,
          [{ strokeDashoffset: `${len}` }, { strokeDashoffset: '0' }],
          {
            delay: tSeg,
            duration: SEGMENT_ANIM_DURATION_MS,
            easing: 'ease-in-out',
          },
          () => {
            if (maskEl) {
              maskEl.style.strokeDashoffset = '0';
            }
          }
        );
      }
    });

    const totalTimelineMs =
      Math.max(0, nodeCount - 1) * STEP_INTERVAL_MS + NODE_ANIM_DURATION_MS + 60;
    completionTimer = window.setTimeout(() => {
      if (!cancelled) {
        setIsTimelineComplete(true);
      }
    }, totalTimelineMs);

    return () => {
      cancelled = true;
      if (completionTimer !== undefined) {
        window.clearTimeout(completionTimer);
      }
      animations.forEach((anim) => {
        try {
          anim.cancel();
        } catch {}
      });
    };
  }, [nodeCount, prefersReduced]);

  // Auto-scroll gently to the active node when opening Belajar tab
  useEffect(() => {
    if (activeIndex < 2) return;
    let userScrolled = false;
    const markUserInteracted = () => {
      userScrolled = true;
    };

    window.addEventListener('wheel', markUserInteracted, { passive: true, once: true });
    window.addEventListener('touchmove', markUserInteracted, { passive: true, once: true });

    const scrollTimer = window.setTimeout(() => {
      if (userScrolled) return;
      const targetBtn = buttonRefs.current[activeIndex];
      targetBtn?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }, 450);

    return () => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener('wheel', markUserInteracted);
      window.removeEventListener('touchmove', markUserInteracted);
    };
  }, [activeIndex, prefersReduced]);

  return (
    <section
      aria-label="Peta Jalan Materi Belajar"
      className="relative w-full rounded-3xl bg-[#0f1a33] border border-[#2a3d6b] overflow-hidden shadow-lg"
    >
      {/* Subtle ambient drifting sakura petals */}
      <SakuraBackdrop />

      {/* Path Canvas */}
      <div
        className="relative w-full mx-auto"
        style={{ height: `${totalHeight}px` }}
      >
        {/* S-Curve Dotted SVG Path Layer */}
        <svg
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${totalHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            {segments.map((seg, idx) => (
              <mask
                key={idx}
                id={`${uid}-seg-mask-${idx}`}
                maskUnits="userSpaceOnUse"
              >
                <path
                  ref={(el) => {
                    maskPathRefs.current[idx] = el;
                  }}
                  d={seg.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={14}
                  strokeLinecap="round"
                  style={
                    prefersReduced
                      ? undefined
                      : { strokeDasharray: '9999', strokeDashoffset: '9999' }
                  }
                />
              </mask>
            ))}
          </defs>

          {segments.map((seg, idx) => (
            <path
              key={idx}
              d={seg.d}
              fill="none"
              stroke={seg.isPassed ? '#E2B957' : '#2a3d6b'}
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeDasharray="1 11"
              vectorEffect="non-scaling-stroke"
              mask={`url(#${uid}-seg-mask-${idx})`}
            />
          ))}
        </svg>

        {/* Interactive Nodes Layer */}
        {nodes.map((node, idx) => (
          <PathNode
            key={node.id}
            node={node}
            side={coords[idx].side}
            xPercent={coords[idx].xPct}
            yPx={coords[idx].y}
            isActivePulsing={node.status === 'active' && isTimelineComplete}
            initialHidden={!prefersReduced && !isTimelineComplete}
            onSelect={onSelectNode}
            buttonRef={(el) => {
              buttonRefs.current[idx] = el;
            }}
            circleRef={(el) => {
              circleRefs.current[idx] = el;
            }}
            labelRef={(el) => {
              labelRefs.current[idx] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
};
