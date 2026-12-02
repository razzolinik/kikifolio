import { experience } from '@/data/experience';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-20">
      <div className="wrap">
        <SectionHeading className="!mb-6">Experience</SectionHeading>

        <ol>
          {experience.map((job, index) => (
            <li key={job.id} className="border-t border-border">
              <ScrollReveal delay={index * 100} className="grid gap-x-10 gap-y-1 py-6 md:grid-cols-[9rem_1fr_1.4fr]">
                <p className="text-sm leading-relaxed text-muted-foreground md:pt-2">
                  {job.period}
                  <span className="md:hidden">, </span>
                  <br className="hidden md:block" />
                  {job.place}
                </p>
                <div>
                  <h3 className="text-2xl md:text-3xl">{job.company}</h3>
                  <p className="font-medium text-rose-ink">{job.role}</p>
                </div>
                <p className="leading-relaxed text-muted-foreground md:pt-1.5">
                  {job.line}{' '}
                  {job.link && <a href={job.link.href} className="text-link">{job.link.label}</a>}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
