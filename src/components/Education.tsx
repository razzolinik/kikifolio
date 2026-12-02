import { education, studyingNow, type Education as EducationItem } from '@/data/education';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Progress = ({ passed, total, gpa }: NonNullable<EducationItem['progress']>) => (
  <div className="mt-6 max-w-md">
    <p className="text-sm font-medium">
      {passed} of {total} subjects passed{gpa && ` · GPA ${gpa}`}
    </p>
    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pink-light" aria-hidden="true">
      <div className="h-full rounded-full bg-pink" style={{ width: `${(passed / total) * 100}%` }} />
    </div>
  </div>
);

const Entry = ({ item, large = false }: { item: EducationItem; large?: boolean }) => (
  <article>
    <h3 className={large ? 'text-3xl md:text-4xl' : 'text-2xl'}>{item.title}</h3>
    <p className="mt-2">
      <span className="font-medium text-rose-ink">{item.institution}</span>
      {item.status && <span className="text-muted-foreground"> · {item.status}</span>}
    </p>
    {item.description && (
      <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{item.description}</p>
    )}
    {item.facts && <p className="mt-3 text-sm text-muted-foreground">{item.facts.join(' · ')}</p>}
    {item.progress && <Progress {...item.progress} />}
  </article>
);

const Education = () => {
  const [current, ...previous] = education;

  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHeading index={5}>Education</SectionHeading>

        <ScrollReveal>
          <Entry item={current} large />

          <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-2 md:gap-16">
            {previous.map((item) => (
              <Entry key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-border pt-8">
            <h3 className="text-2xl">Studying now</h3>
            <ul className="flex flex-wrap gap-2">
              {studyingNow.map((topic) => (
                <li key={topic} className="chip">{topic}</li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Education;
