import { projectAnchor, type Project } from '@/data/projects';
import ImagePlaceholder from './ImagePlaceholder';
import ProjectLinks from './ProjectLinks';
import TechList from './TechList';

const InProgressCard = ({ project }: { project: Project }) => (
  <article id={projectAnchor(project.id)} className="rounded-2xl border border-dashed border-pink p-6 md:p-8">
    <p className="text-sm font-medium text-rose-ink">In progress</p>
    <h3 className="mt-2 text-2xl md:text-3xl">{project.title}</h3>
    <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>
    <div className="mt-6">
      <TechList items={project.tech} />
    </div>
  </article>
);

const ProjectCard = ({ project }: { project: Project }) => {
  if (project.status !== 'done') return <InProgressCard project={project} />;

  const meta = [project.team, project.context].filter(Boolean).join(' · ');

  return (
    <article id={projectAnchor(project.id)} className="surface overflow-hidden">
      {project.image ? (
        <img {...project.image} loading="lazy" className="h-auto w-full border-b border-border" />
      ) : (
        <ImagePlaceholder name={project.title} className="m-3 aspect-video" />
      )}

      <div className="p-6 md:p-8">
        {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
        <h3 className="mt-1 text-3xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-foreground/85">{project.summary}</p>

        {project.highlights && (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-pink">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {project.role && (
          <div className="mt-5">
            <h4 className="font-display text-xl italic text-rose-ink">My role</h4>
            <p className="mt-1 text-sm leading-relaxed text-foreground/85">{project.role}</p>
          </div>
        )}

        <div className="mt-6 space-y-6">
          <TechList items={project.tech} />
          {project.note && <p className="text-sm text-muted-foreground">{project.note}</p>}
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
