import { caseStudies, featuredProjects, otherProjects, projectAnchor, type Project } from '@/data/projects';
import CaseStudy from './CaseStudy';
import ProjectCard from './ProjectCard';
import ProjectLinks from './ProjectLinks';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

/** Two independent columns, so each card is as tall as its content. One column on mobile, in data order. */
const columns = [0, 1].map((column) =>
  featuredProjects.map((project, order) => ({ project, order })).filter(({ order }) => order % 2 === column)
);

const OtherProject = ({ project }: { project: Project }) => (
  <li
    id={projectAnchor(project.id)}
    className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[13rem_1fr_auto] md:items-baseline"
  >
    <h4 className="font-display text-2xl">{project.title}</h4>
    <div>
      <p className="text-foreground/85">{project.summary}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {[project.tech.join(', '), project.team].filter(Boolean).join(' · ')}
      </p>
    </div>
    <ProjectLinks project={project} />
  </li>
);

const Projects = () => {
  return (
    <section id="projects" className="pt-20 md:pt-28">
      <div className="wrap">
        <SectionHeading index={3}>Projects</SectionHeading>
      </div>

      {caseStudies.map((project) => (
        <CaseStudy key={project.id} project={project} />
      ))}

      <div className="wrap pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="flex flex-col gap-8 md:grid md:grid-cols-2">
          {columns.map((column, index) => (
            <div key={index} className="contents md:flex md:flex-col md:gap-8">
              {column.map(({ project, order }) => (
                <div key={project.id} style={{ order }}>
                  <ScrollReveal>
                    <ProjectCard project={project} />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          ))}
        </div>

        <ScrollReveal className="mt-20">
          <h3 className="text-3xl">Other work</h3>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {otherProjects.map((project) => (
              <OtherProject key={project.id} project={project} />
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Projects;
