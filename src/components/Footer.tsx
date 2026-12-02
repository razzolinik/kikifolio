import kikiLogo from '@/assets/kiki-logo.webp';
import { site } from '@/data/site';

const links = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img src={kikiLogo} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 object-contain" />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {site.name}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-link"
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="text-link">Back to top ↑</a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
