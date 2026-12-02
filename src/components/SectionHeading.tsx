import { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

const KANJI = ['一', '二', '三'];

interface SectionHeadingProps {
  /** 1-based number. Only the main chapters have one */
  index?: number;
  children: ReactNode;
  className?: string;
}

const SectionHeading = ({ index, children, className }: SectionHeadingProps) => {
  const { ref, isVisible } = useInView();

  return (
    <div ref={ref} data-visible={isVisible} className={cn('mb-10 md:mb-14', className)}>
      {index && (
        <p className="mb-4 flex items-center gap-3" aria-hidden="true">
          <span className="heading-number text-sm font-medium tabular-nums">{String(index).padStart(2, '0')}</span>
          <span
            lang="ja"
            className="heading-kanji font-jp text-4xl leading-none text-rose-ink [.on-dark_&]:text-pink"
          >
            {KANJI[index - 1]}
          </span>
        </p>
      )}
      <div data-visible={isVisible} className="reveal">
        <h2 className={index ? 'text-4xl md:text-6xl' : 'text-3xl md:text-4xl'}>{children}</h2>
      </div>
    </div>
  );
};

export default SectionHeading;
