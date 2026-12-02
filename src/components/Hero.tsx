import { ArrowDown, Download } from 'lucide-react';
import heroBg from '@/assets/hero-bg.webp';
import kikiLogo from '@/assets/kiki-logo.webp';
import { cvLinkProps } from '@/data/site';

const Hero = () => {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        width={1200}
        height={800}
        {...{ fetchpriority: 'high' }} // React 18 only knows the lowercase attribute
        className="hero-mask absolute right-0 top-0 h-[55%] w-full object-cover object-[55%_30%] opacity-60 lg:h-full lg:w-[62%] lg:opacity-100"
      />

      <div className="wrap relative pb-24 pt-32 motion-safe:animate-fade-in-up">
        <div className="max-w-xl">
          <img src={kikiLogo} alt="Kiki" width={120} height={120} className="-ml-3 h-28 w-28 md:h-32 md:w-32" />

          <h1 className="mt-4 text-6xl leading-[0.95] md:text-7xl lg:text-8xl">
            Khiara <br />
            <span className="italic text-rose-ink">Razzolini</span>
          </h1>

          <p className="mt-8 text-lg font-medium md:text-xl">Full-stack developer · Automation with n8n</p>

          <p className="mt-4 max-w-md leading-relaxed text-foreground/80 md:text-lg">
            I build web apps and the automations around them. React, Node and Java on the code side; n8n, WhatsApp and
            CRMs on the automation side.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href="#projects" className="btn-primary">See projects</a>
            <a {...cvLinkProps} className="text-link">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 p-2 text-foreground/70 transition-colors hover:text-foreground md:block"
      >
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
