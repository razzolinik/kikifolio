import { CSSProperties, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Moves without fading, for glass children */
  slide?: boolean;
}

/** Fades content in once. With prefers-reduced-motion the content is simply there. */
const ScrollReveal = ({ children, className, delay = 0, slide }: ScrollRevealProps) => {
  const { ref, isVisible } = useInView();

  return (
    <div
      ref={ref}
      data-visible={isVisible}
      className={cn(slide ? 'reveal-slide' : 'reveal', className)}
      style={delay ? ({ '--delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
