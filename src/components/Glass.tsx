import { ElementType, ComponentPropsWithoutRef, Ref } from 'react';
import { cn } from '@/lib/utils';

type GlassProps<T extends ElementType> = {
  as?: T;
  dark?: boolean;
  innerRef?: Ref<HTMLElement>;
} & Omit<ComponentPropsWithoutRef<T>, 'as'>;

/** Liquid glass surface. Styles live in index.css, the moving reflection in usePageMotion. */
const Glass = <T extends ElementType = 'div'>({ as, dark, innerRef, className, children, ...props }: GlassProps<T>) => {
  const Tag: ElementType = as ?? 'div';
  return (
    <Tag ref={innerRef} className={cn('glass', dark && 'glass-dark', className)} {...props}>
      <span className="glass-glare" aria-hidden="true" />
      {children}
    </Tag>
  );
};

export default Glass;
