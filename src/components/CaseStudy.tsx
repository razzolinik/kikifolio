import { projectAnchor, type Project } from '@/data/projects';
import ImagePlaceholder from './ImagePlaceholder';
import ProjectLinks from './ProjectLinks';
import ScrollReveal from './ScrollReveal';
import TechList from './TechList';

const CaseStudy = ({ project }: { project: Project }) => (
  <article id={projectAnchor(project.id)} className="on-dark scroll-mt-[72px] bg-charcoal py-20 text-cream md:py-28">
    <div className="wrap">
      <ScrollReveal className="max-w-3xl">
        <p className="text-sm text-pink">Case study</p>
        <h3 className="mt-3 text-4xl leading-tight md:text-6xl">{project.title}</h3>
        <p className="mt-4 text-cream/75">{project.context}</p>
      </ScrollReveal>

      <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          {project.image ? (
            <img {...project.image} loading="lazy" className="h-auto w-full rounded-xl" />
          ) : (
            <ImagePlaceholder name="MyMemoriesMedia" className="aspect-[4/3] sm:aspect-[5/2] lg:aspect-[4/3]" />
          )}
        </ScrollReveal>

        <dl className="divide-y divide-cream/15 border-y border-cream/15">
          {project.sections?.map((section) => (
            <div key={section.title} className="py-6">
              <dt className="font-display text-2xl italic text-pink">{section.title}</dt>
              <dd className="mt-2 max-w-prose leading-relaxed text-cream/85">{section.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 space-y-6">
        <TechList items={project.tech} />
        <ProjectLinks project={project} />
      </div>
    </div>
  </article>
);

export default CaseStudy;
