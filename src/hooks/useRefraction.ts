import { useEffect, useRef } from 'react';

const SVG_NS = 'http://www.w3.org/2000/svg';
let nextId = 0;

/** Only Chromium draws SVG filters inside backdrop-filter. Others parse it and then show nothing. */
const canRefract = () => {
  const brands = (navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  return (
    !!brands?.some(({ brand }) => brand === 'Chromium') &&
    window.matchMedia('(min-width: 1024px) and (hover: hover)').matches
  );
};

/** Red moves the image sideways and blue up and down. Flat grey in the middle leaves it still, so only the rim bends. */
const displacementMap = (width: number, height: number, radius: number) => {
  const rim = Math.min(width, height) * 0.16;
  const svg = `<svg xmlns="${SVG_NS}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#000"/>
    <rect width="100%" height="100%" rx="${radius}" fill="url(#x)"/>
    <rect width="100%" height="100%" rx="${radius}" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="${rim}" y="${rim}" width="${width - rim * 2}" height="${height - rim * 2}" rx="${radius}" fill="rgb(128,128,128)" style="filter:blur(${rim * 0.5}px)"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

/** Bends what is behind the rim of a .glass element, like a thick lens. Does nothing where unsupported. */
export const useRefraction = <T extends HTMLElement>(strength = 60) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !canRefract()) return;

    const id = `refraction-${nextId++}`;
    const holder = document.createElementNS(SVG_NS, 'svg');
    holder.setAttribute('aria-hidden', 'true');
    holder.setAttribute('style', 'position:absolute;width:0;height:0');
    document.body.append(holder);

    const draw = () => {
      const { offsetWidth: width, offsetHeight: height } = element;
      if (!width || !height) return;
      const radius = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
      holder.innerHTML = `<filter id="${id}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}" color-interpolation-filters="sRGB">
        <feImage href="${displacementMap(width, height, radius)}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="none" result="map"/>
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${-strength}" xChannelSelector="R" yChannelSelector="B"/>
      </filter>`;
      element.style.setProperty('--refraction', `url(#${id})`);
      element.style.setProperty('--glass-blur', '7px');
    };

    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => {
      observer.disconnect();
      holder.remove();
      element.style.removeProperty('--refraction');
      element.style.removeProperty('--glass-blur');
    };
  }, [strength]);

  return ref;
};
