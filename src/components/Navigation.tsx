import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import kikiLogo from '@/assets/kiki-logo.webp';
import { useRefraction } from '@/hooks/useRefraction';
import { cn } from '@/lib/utils';
import Glass from './Glass';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const glassRef = useRefraction<HTMLElement>(34);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    // The menu only exists below lg: close it if the window grows past that
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleResize = () => desktop.matches && setIsOpen(false);

    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleResize);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleResize);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header>
      <div className="progress-bar fixed inset-x-0 top-0 z-[55] h-[3px] bg-crimson" aria-hidden="true" />

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 z-40 overflow-y-auto bg-pink-light transition-opacity duration-300 lg:hidden',
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      >
        <ul className="wrap divide-y divide-charcoal/10 pb-10 pt-28">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block py-4 font-display text-4xl" onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
        <Glass as="nav" innerRef={glassRef} aria-label="Main" data-open={isOpen} className="glass-nav mx-auto flex h-16 max-w-6xl items-center justify-between pl-4 pr-3 md:pl-6">
          <a href="#top" aria-label="Kiki, back to top" onClick={() => setIsOpen(false)}>
            <img src={kikiLogo} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
          </a>

          <ul className="hidden items-center gap-8 pr-3 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">{link.label}</a>
              </li>
            ))}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="p-2.5 lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </Glass>
      </div>
    </header>
  );
};

export default Navigation;
