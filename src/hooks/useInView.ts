import { useEffect, useRef, useState } from 'react';

/** True from the first time the element enters the screen. */
export const useInView = <T extends HTMLElement = HTMLDivElement>(rootMargin = '0px 0px -10% 0px') => {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isVisible };
};
