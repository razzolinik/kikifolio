import { projectAnchor, type Project } from '@/data/projects';
import { cn } from '@/lib/utils';
import Glass from './Glass';
import ImagePlaceholder from './ImagePlaceholder';
import ProjectLinks from './ProjectLinks';
import ScrollReveal from './ScrollReveal';
import TechList from './TechList';

const Details = ({ project, className }: { project: Project; className?: string }) => {
  const meta = [project.team, project.context].filter(Boolean).join(', ');

  return (
    <Glass className={cn('glass-lift p-6 md:p-8', className)}>
      <h3 className="text-3xl md:text-4xl">{project.title}</h3>
      {meta && <p className="mt-1 text-sm text-foreground/80">{meta}</p>}
      <p className="mt-3 leading-relaxed">{project.summary}</p>
      {project.role && (
        <p className="mt-3 text-sm leading-relaxed text-foreground/90">
          <span className="font-display text-lg italic text-rose-ink">My role </span>
          {project.role}
        </p>
      )}
      <div className="mt-5 space-y-5">
        <TechList items={project.tech} />
        {project.note && <p className="text-sm text-foreground/80">{project.note}</p>}
        <ProjectLinks project={project} />
      </div>
    </Glass>
  );
};

const Preview = ({ project, className }: { project: Project; className?: string }) =>
  project.image ? (
    <img
      {...project.image}
      loading="lazy"
      className={cn('h-auto w-full rounded-2xl border border-charcoal/10 shadow-xl shadow-wine/10', className)}
    />
  ) : (
    <ImagePlaceholder className={cn('aspect-[5/2] pb-16', className)} />
  );

/** Wide: the glass sits on top of the screenshot. */
export const WideProject = ({ project }: { project: Project }) => (
  <article id={projectAnchor(project.id)} className="grid lg:grid-cols-12 lg:items-end">
    <ScrollReveal className="lg:col-span-9 lg:col-start-1 lg:row-start-1">
      <Preview project={project} />
    </ScrollReveal>
    <ScrollReveal slide className="relative -mt-10 px-3 sm:px-8 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-mb-12 lg:mt-0 lg:px-0">
      <Details project={project} />
    </ScrollReveal>
  </article>
);

/** Tall: the glass climbs over the bottom of the screenshot. */
export const TallProject = ({ project }: { project: Project }) => (
  <article id={projectAnchor(project.id)}>
    <ScrollReveal>
      <Preview project={project} />
    </ScrollReveal>
    <ScrollReveal slide className="relative -mt-12 px-3 sm:px-8 lg:pl-10 lg:pr-5">
      <Details project={project} />
    </ScrollReveal>
  </article>
);

export const UpcomingProject = ({ project }: { project: Project }) => (
  <article id={projectAnchor(project.id)} className="rounded-2xl border border-dashed border-rose-ink/60 bg-pink-light/80 p-6">
    <p className="text-sm font-medium text-rose-ink">In progress</p>
    <h3 className="mt-1 text-2xl">{project.title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{project.summary}</p>
    <div className="mt-4">
      <TechList items={project.tech} />
    </div>
  </article>
);
