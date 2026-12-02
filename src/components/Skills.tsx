import { capabilities } from '@/data/skills';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Skills = () => {
  return (
    <section id="skills" className="section bg-muted">
      <div className="wrap">
        <SectionHeading index={2}>
          What I can do, <span className="italic">and where to see it</span>
        </SectionHeading>

        <ScrollReveal>
          <ul className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {capabilities.map((capability) => (
              <li key={capability.id} className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[1fr_1.5fr] lg:grid-cols-[1fr_1.4fr_1fr]">
                <h3 className="text-2xl">{capability.title}</h3>
                <p className="leading-relaxed text-foreground/80">{capability.includes.join(', ')}</p>
                <ul className="flex flex-wrap content-start gap-x-5 gap-y-2 text-sm md:col-start-2 lg:col-start-auto lg:flex-col">
                  {capability.proof.map(({ label, href }) => (
                    <li key={label}>
                      <a href={href} className="text-link">{label}</a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Skills;
