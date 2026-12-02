import { experience } from '@/data/experience';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Experience = () => {
  return (
    <section id="experience" className="section bg-muted">
      <div className="wrap">
        <SectionHeading index={4}>Experience</SectionHeading>

        <ScrollReveal>
          <ol className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {experience.map((job) => (
              <li key={job.id} className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[13rem_1fr]">
                <p className="text-sm leading-relaxed text-muted-foreground md:pt-2">
                  {job.period}
                  <br />
                  {job.place}
                </p>
                <div>
                  <h3 className="text-3xl">{job.company}</h3>
                  <p className="mt-1 font-medium">{job.role}</p>
                  <p className="mt-3 max-w-prose leading-relaxed text-foreground/80">{job.description}</p>
                  {job.link && (
                    <a href={job.link.href} className="text-link mt-4 text-sm">{job.link.label}</a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Experience;
