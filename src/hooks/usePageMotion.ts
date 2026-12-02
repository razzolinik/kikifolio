import { useEffect } from 'react';

/** Distance in px from the top of the window to the middle of the navbar */
const NAV_MIDDLE = 46;

/**
 * One scroll listener and one pointer listener for the whole page.
 * - Scroll: progress bar, dark navbar over dark sections, and parallax for every [data-parallax="speed"] on desktop.
 * - Pointer: moves the reflection of the .glass under the cursor.
 */
export const usePageMotion = () => {
  useEffect(() => {
    const root = document.documentElement;
    const canParallax = window.matchMedia(
      '(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)'
    );
    const progressBar = document.querySelector<HTMLElement>('.progress-bar');
    const darkSections = document.querySelectorAll('.on-dark');
    let layers: HTMLElement[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const range = root.scrollHeight - window.innerHeight;
      // Set on the bar itself: an inherited variable on <html> would restyle the whole page per frame
      if (progressBar) progressBar.style.transform = `scaleX(${range > 0 ? Math.min(window.scrollY / range, 1) : 0})`;

      const underNav = [...darkSections].some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top < NAV_MIDDLE && bottom > NAV_MIDDLE;
      });

      // Read everything first, then write, so the browser lays out once
      const offsets = layers.map((layer) => {
        const box = (layer.offsetParent ?? layer).getBoundingClientRect();
        if (box.bottom < -200 || box.top > window.innerHeight + 200) return null;
        return (box.top + box.height / 2 - window.innerHeight / 2) * Number(layer.dataset.parallax);
      });
      root.classList.toggle('nav-dark', underNav);
      layers.forEach((layer, index) => {
        const offset = offsets[index];
        if (offset !== null) layer.style.translate = `0 ${offset.toFixed(1)}px`;
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const setUp = () => {
      layers.forEach((layer) => (layer.style.translate = ''));
      layers = canParallax.matches ? [...document.querySelectorAll<HTMLElement>('[data-parallax]')] : [];
      requestUpdate();
    };

    const handlePointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const surface = (e.target as Element).closest?.<HTMLElement>('.glass');
      if (!surface) return;
      const box = surface.getBoundingClientRect();
      surface.style.setProperty('--mx', `${e.clientX - box.left}px`);
      surface.style.setProperty('--my', `${e.clientY - box.top}px`);
    };

    setUp();
    canParallax.addEventListener('change', setUp);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    document.addEventListener('pointermove', handlePointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      canParallax.removeEventListener('change', setUp);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      document.removeEventListener('pointermove', handlePointer);
    };
  }, []);
};
