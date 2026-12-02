import { aboutBlocks, aboutClosing, milestones, workStyle } from '@/data/about';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';
import KikiKana from './KikiKana';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Milestones = () => {
  const { ref, isVisible } = useInView();

  return (
    <div ref={ref} data-visible={isVisible} className="relative mt-20 md:mt-28">
      <div className="grow-x absolute inset-x-0 top-[5px] hidden h-px bg-pink/40 md:block" aria-hidden="true" />
      <ol className="grid gap-6 md:grid-cols-5 md:gap-5">
        {milestones.map(({ year, label }, index) => (
          <li key={label} className="flex gap-4 md:block">
            <span className="mt-2 block h-[11px] w-[11px] shrink-0 rounded-full bg-crimson md:mt-0" aria-hidden="true" />
            <ScrollReveal delay={index * 110} className="md:mt-4">
              <p className="font-display text-2xl text-pink">{year}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-cream/80">{label}</p>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </div>
  );
};

const WorkStyle = () => (
  <div className="mt-24 md:mt-32">
    <ScrollReveal>
      <h3 className="text-3xl md:text-5xl">How I work, with receipts</h3>
    </ScrollReveal>
    <div className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-[1.25fr_1fr]">
      {workStyle.map(({ title, text, link }, index) => (
        <ScrollReveal key={title} delay={(index % 2) * 120} className={cn(index % 2 === 1 && 'md:translate-y-14')}>
          <h4 className="text-3xl italic text-pink">{title}</h4>
          <p className="mt-2 max-w-md leading-relaxed text-cream/85">{text}</p>
          {link && (
            <a href={link.href} className="text-link mt-3 text-sm">{link.label}</a>
          )}
        </ScrollReveal>
      ))}
    </div>
  </div>
);

const About = () => {
  return (
    <section id="about" className="section on-dark relative overflow-hidden bg-charcoal text-cream">
      <div
        className="slow-shift pointer-events-none absolute -inset-[15%] bg-[radial-gradient(60%_40%_at_20%_22%,hsl(var(--wine)),transparent),radial-gradient(50%_35%_at_85%_80%,hsl(var(--wine)),transparent)]"
        aria-hidden="true"
      />

      <div className="wrap relative">
        <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[20rem_1fr]">
          <div>
            <KikiKana className="flex gap-4 pr-10 sm:max-w-md lg:sticky lg:top-28 lg:flex-col lg:gap-0 lg:pr-0" />
          </div>

          <div>
            <SectionHeading index={1}>
              Hi, I'm Kiki. I notice the pixel <span className="italic text-pink">that's off.</span>
            </SectionHeading>

            <div className="space-y-12">
              {aboutBlocks.map(({ title, text }) => (
                <ScrollReveal key={title}>
                  <h3 className="text-3xl md:text-4xl">{title}</h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-cream/80">{text}</p>
                </ScrollReveal>
              ))}
              <ScrollReveal>
                <p className="font-display text-3xl italic text-pink md:text-4xl">{aboutClosing}</p>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <Milestones />
        <WorkStyle />
      </div>
    </section>
  );
};

export default About;
