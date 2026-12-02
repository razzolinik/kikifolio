import { ReactNode } from 'react';
import ScrollReveal from './ScrollReveal';

const KANJI = ['一', '二', '三', '四', '五', '六', '七'];

interface SectionHeadingProps {
  /** 1-based position of the section on the page */
  index: number;
  children: ReactNode;
}

const SectionHeading = ({ index, children }: SectionHeadingProps) => (
  <ScrollReveal className="mb-10 md:mb-14">
    <p className="flex items-baseline gap-2.5 text-sm" aria-hidden="true">
      <span className="font-medium tabular-nums">{String(index).padStart(2, '0')}</span>
      <span lang="ja" className="font-jp text-base text-rose-ink [.on-dark_&]:text-pink">
        {KANJI[index - 1]}
      </span>
    </p>
    <h2 className="mt-3 text-4xl md:text-5xl">{children}</h2>
  </ScrollReveal>
);

export default SectionHeading;
