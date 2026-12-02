import { featuredProjects, otherProjects, projectAnchor, upcomingProjects, type Project } from '@/data/projects';
import { TallProject, UpcomingProject, WideProject } from './ProjectCard';
import ProjectLinks from './ProjectLinks';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const OtherProject = ({ project }: { project: Project }) => (
  <li id={projectAnchor(project.id)} className="border-t border-charcoal/20 py-4">
    <div className="flex items-baseline justify-between gap-6">
      <h4 className="text-xl">{project.title}</h4>
      <ProjectLinks project={project} />
    </div>
    <p className="mt-1 text-sm leading-relaxed">{project.summary}</p>
    <p className="mt-1 text-xs text-foreground/75">{project.tech.join(', ')}</p>
  </li>
);

const Projects = () => {
  const [first, second, third] = featuredProjects;

  return (
    <section id="projects" className="section relative overflow-hidden bg-gradient-to-b from-pink-light via-pink/45 to-pink-light">
      <div aria-hidden="true">
        <span lang="ja" data-parallax="0.1" className="big-kanji -right-[6vw] top-[2%] text-[38vw] text-crimson/10">
          作
        </span>
        <div data-parallax="-0.08" className="disc -left-[8rem] top-[24%] h-[22rem] w-[22rem] bg-crimson/80 md:h-[30rem] md:w-[30rem]" />
        <div data-parallax="0.07" className="disc right-[-6rem] top-[46%] h-[18rem] w-[18rem] bg-pink md:h-[26rem] md:w-[26rem]" />
        <div className="disc slow-shift left-[38%] top-[56%] hidden h-[15rem] w-[15rem] bg-crimson/60 lg:block" />
      </div>

      <div className="wrap relative">
        <SectionHeading index={2}>
          Things I made <span className="italic">work</span>
        </SectionHeading>

        <WideProject project={first} />

        <div className="mt-20 grid gap-16 lg:mt-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <TallProject project={second} />
          </div>
          <div className="space-y-10 lg:col-span-5 lg:mt-28">
            <TallProject project={third} />
            {upcomingProjects.map((project) => (
              <ScrollReveal key={project.id}>
                <UpcomingProject project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal className="mt-20 grid gap-x-12 gap-y-6 md:mt-28 lg:grid-cols-[14rem_1fr]">
          <h3 className="text-3xl">
            Other work, <span className="italic">in short</span>
          </h3>
          <ul className="grid gap-x-12 sm:grid-cols-2">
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
