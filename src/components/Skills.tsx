import { skillGroups } from '@/data/skills';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Skills = () => {
  return (
    <section id="skills" className="bg-muted py-16 md:py-20">
      <div className="wrap">
        <SectionHeading className="!mb-8">The toolbox</SectionHeading>

        <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(({ title, items, seenIn }, index) => (
            <ScrollReveal key={title} delay={(index % 4) * 90}>
              <h3 className="text-2xl">{title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="chip">{item}</li>
                ))}
              </ul>
              <a
                href={seenIn.href}
                className="mt-2 inline-block py-1 text-xs text-muted-foreground underline decoration-pink underline-offset-4 transition-colors hover:text-rose-ink"
              >
                Seen in {seenIn.label}
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
