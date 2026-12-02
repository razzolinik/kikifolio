import { CSSProperties } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

/** Stroke order of キ: short bar, long bar, then the diagonal. */
const STROKES = ['M28 78 L172 48', 'M14 124 L186 92', 'M78 8 L126 196'];

const Letter = ({ id, offset }: { id: string; offset: number }) => (
  <svg viewBox="0 0 200 200" className="block h-auto w-full overflow-visible">
    <mask id={id} maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="240">
      {STROKES.map((path, index) => (
        <path
          key={path}
          d={path}
          pathLength={1}
          className="stroke"
          fill="none"
          stroke="#fff"
          strokeWidth={42}
          style={{ '--n': offset + index } as CSSProperties}
        />
      ))}
    </mask>
    <text
      x="100"
      y="174"
      textAnchor="middle"
      fontSize="196"
      fill="currentColor"
      mask={`url(#${id})`}
      className="font-jp"
    >
      キ
    </text>
  </svg>
);

/** キキ, written stroke by stroke when it comes into view. */
const KikiKana = ({ className }: { className?: string }) => {
  const { ref, isVisible } = useInView('0px 0px -20% 0px');

  return (
    <div ref={ref} data-visible={isVisible} lang="ja" aria-hidden="true" className={cn('select-none', className)}>
      <div className="kana-float w-full text-pink">
        <Letter id="kana-1" offset={0} />
      </div>
      <div className="kana-float is-second w-full text-crimson">
        <Letter id="kana-2" offset={3} />
      </div>
    </div>
  );
};

export default KikiKana;
