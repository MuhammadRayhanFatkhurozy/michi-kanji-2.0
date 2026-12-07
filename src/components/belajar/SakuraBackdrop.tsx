import React from 'react';

const PETAL_SPECS = [
  { left: '12%', top: '8%', size: 10, delay: '0s', duration: '11s', driftX: '18px', rot: '42deg' },
  { left: '84%', top: '16%', size: 12, delay: '2.2s', duration: '13s', driftX: '-22px', rot: '-35deg' },
  { left: '24%', top: '38%', size: 9, delay: '4.1s', duration: '12s', driftX: '16px', rot: '50deg' },
  { left: '78%', top: '54%', size: 11, delay: '1.3s', duration: '14s', driftX: '-18px', rot: '-48deg' },
  { left: '16%', top: '72%', size: 10, delay: '3.4s', duration: '12.5s', driftX: '20px', rot: '38deg' },
  { left: '82%', top: '86%', size: 9, delay: '5.2s', duration: '13.5s', driftX: '-14px', rot: '-30deg' },
];

export const SakuraBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
    >
      {PETAL_SPECS.map((petal, idx) => (
        <span
          key={idx}
          className="study-sakura-petal"
          style={
            {
              left: petal.left,
              top: petal.top,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 0.72)}px`,
              '--petal-delay': petal.delay,
              '--petal-duration': petal.duration,
              '--petal-drift-x': petal.driftX,
              '--petal-rot': petal.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
