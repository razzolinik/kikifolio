import { CSSProperties } from 'react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import heroBg from '@/assets/hero-bg.webp';
import { cvLinkProps } from '@/data/site';
import { useRefraction } from '@/hooks/useRefraction';
import Glass from './Glass';

/** Position in the staggered entrance */
const step = (i: number) => ({ '--i': i }) as CSSProperties;

const Hero = () => {
  const cardRef = useRefraction<HTMLElement>(90);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden lg:items-center">
      <img
        src={heroBg}
        alt=""
        width={1200}
        height={800}
        {...{ fetchpriority: 'high' }} // React 18 only knows the lowercase attribute
        data-parallax="-0.06"
        className="absolute -inset-y-[6%] left-0 h-[112%] w-full object-cover object-[60%_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />

      <div lang="ja" aria-hidden="true" className="pointer-events-none absolute inset-0 select-none font-jp leading-none">
        <span className="kana-in absolute left-[4%] top-[11%] block text-[38vw] text-cream/60 lg:left-auto lg:right-[25%] lg:top-[4%] lg:text-[30vw]" style={step(0)}>
          <span className="kana-drift block">キ</span>
        </span>
        <span className="kana-in absolute right-[2%] top-[20%] block text-[38vw] text-crimson/45 lg:right-[1%] lg:top-[34%] lg:text-[30vw]" style={step(1)}>
          <span className="kana-drift is-second block">キ</span>
        </span>
      </div>

      <div className="wrap relative pb-10 pt-28 lg:py-28">
        <Glass innerRef={cardRef} className="enter max-w-[34rem] p-7 sm:p-10 lg:p-12" style={step(0)}>
          <p className="enter flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium" style={step(1)}>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-rose-ink" aria-hidden="true" />
              Argentina
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-ink" aria-hidden="true" />
              Available for remote work
            </span>
          </p>

          <h1 className="mt-5 text-[3.6rem] leading-[0.95] sm:text-7xl lg:text-8xl">
            <span className="rise block overflow-hidden pb-[0.08em]" style={step(2)}>
              <span>Khiara</span>
            </span>{' '}
            <span className="rise -mt-[0.08em] block overflow-hidden pb-[0.14em] italic text-rose-ink" style={step(3)}>
              <span>Razzolini</span>
            </span>
          </h1>

          {/*
            Other options for this line:
            "Code, automation and a good eye for detail."
            "I like making things work, and look good."
          */}
          <p className="enter mt-4 max-w-sm text-lg leading-snug md:text-xl" style={step(5)}>
            I build things that work, and the details nobody sees.
          </p>

          <div className="enter mt-8 flex flex-wrap items-center gap-x-7 gap-y-5" style={step(6)}>
            <Glass as="a" dark href="#projects" className="btn-glass">
              See projects
              <ArrowRight size={18} aria-hidden="true" />
            </Glass>
            <a {...cvLinkProps} className="text-link">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </Glass>
      </div>
    </section>
  );
};

export default Hero;
