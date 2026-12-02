import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import kikiLogo from '@/assets/kiki-logo.webp';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'border-b border-transparent transition-colors duration-300',
          isOpen ? 'bg-background' : isScrolled && 'glass-bar'
        )}
      >
        <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between">
          <a href="#top" aria-label="Kiki, back to top" onClick={() => setIsOpen(false)}>
            <img src={kikiLogo} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">{link.label}</a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn-small hidden lg:inline-flex">Let's Talk</a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="-mr-2 p-2.5 lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </nav>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-background transition-opacity duration-200 lg:hidden',
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      >
        <ul className="wrap divide-y divide-border py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block py-4 font-display text-3xl" onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navigation;
