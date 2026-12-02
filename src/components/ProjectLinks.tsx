import { ExternalLink, Github, Play, type LucideIcon } from 'lucide-react';
import type { Project } from '@/data/projects';

/** A link with no URL yet is not rendered at all. */
const ProjectLinks = ({ project }: { project: Project }) => {
  const { demo, video, repo, repoServer } = project.links;
  const all: { href?: string; label: string; icon: LucideIcon }[] = [
    { href: demo, label: 'Live demo', icon: ExternalLink },
    { href: video, label: 'Watch demo', icon: Play },
    { href: repo, label: repoServer ? 'Client code' : 'Code', icon: Github },
    { href: repoServer, label: 'Server code', icon: Github },
  ];
  const links = all.filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
      {links.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
            <Icon size={16} aria-hidden="true" />
            {label}
            <span className="sr-only">: {project.title} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default ProjectLinks;
