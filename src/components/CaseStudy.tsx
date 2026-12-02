import { KeyRound } from 'lucide-react';
import { caseStudies, projectAnchor } from '@/data/projects';
import ProjectLinks from './ProjectLinks';
import ScrollReveal from './ScrollReveal';
import TechList from './TechList';

const CaseStudy = () => (
  <>
    {caseStudies.map((project) => (
      <section
        key={project.id}
        id={projectAnchor(project.id)}
        aria-labelledby={`${project.id}-title`}
        className="section on-dark relative overflow-hidden bg-charcoal text-cream"
      >
        <span
          lang="ja"
          aria-hidden="true"
          data-parallax="0.12"
          className="big-kanji -right-[4vw] top-[4%] text-[46vw] text-wine lg:text-[34vw]"
        >
          鍵
        </span>

        <div className="wrap relative">
          <ScrollReveal className="max-w-3xl">
            <h2 id={`${project.id}-title`} className="text-4xl leading-tight md:text-6xl">{project.title}</h2>
            <p className="mt-4 text-lg text-cream/85">{project.context}</p>
          </ScrollReveal>

          {project.finding && (
            <ScrollReveal className="mt-12 flex max-w-4xl items-start gap-5 rounded-2xl bg-rose-ink p-6 sm:gap-7 sm:p-9 md:mt-16">
              <KeyRound className="mt-1 h-8 w-8 shrink-0 sm:h-11 sm:w-11" strokeWidth={1.5} aria-hidden="true" />
              <p>
                <span className="block text-sm font-medium">What the audit turned up</span>
                <span className="mt-1 block font-display text-3xl font-medium leading-tight sm:text-5xl">{project.finding}</span>
              </p>
            </ScrollReveal>
          )}

          <dl className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {project.sections?.map((section, index) => (
              <ScrollReveal key={section.title} delay={index * 100}>
                <dt className="font-display text-2xl italic text-pink">{section.title}</dt>
                <dd className="mt-2 leading-relaxed text-cream/85">{section.text}</dd>
              </ScrollReveal>
            ))}
          </dl>

          {project.image && (
            <img {...project.image} loading="lazy" className="mt-14 h-auto w-full rounded-2xl" />
          )}

          <div className="mt-12 space-y-6">
            <TechList items={project.tech} />
            <ProjectLinks project={project} />
          </div>
        </div>
      </section>
    ))}
  </>
);

export default CaseStudy;
