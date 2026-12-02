import { KeyboardEvent, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { certifications } from '@/data/certifications';
import { cn } from '@/lib/utils';
import ImagePlaceholder from './ImagePlaceholder';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const total = certifications.length;

const Certifications = () => {
  const [current, setCurrent] = useState(0);

  const step = (by: number) => setCurrent((index) => (index + by + total) % total);

  const handleKeyDown = (e: KeyboardEvent) => {
    const actions: Record<string, () => void> = {
      ArrowLeft: () => step(-1),
      ArrowRight: () => step(1),
      Home: () => setCurrent(0),
      End: () => setCurrent(total - 1),
    };
    if (!actions[e.key]) return;
    e.preventDefault();
    actions[e.key]();
  };

  return (
    <section id="certifications" className="section bg-muted">
      <div className="wrap">
        <SectionHeading index={6}>Certifications</SectionHeading>

        <ScrollReveal>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Certifications"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            <div className="surface overflow-hidden">
              <div
                className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
                aria-live="polite"
              >
                {certifications.map((cert, index) => (
                  <div
                    key={cert.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${total}`}
                    aria-hidden={index !== current}
                    className="grid w-full shrink-0 md:grid-cols-2"
                  >
                    <div className="flex h-64 items-center justify-center bg-pink-light p-6 sm:h-72 md:h-96">
                      {cert.image ? (
                        <img
                          {...cert.image}
                          loading="lazy"
                          className="h-auto max-h-full w-auto max-w-full rounded-lg border border-border"
                        />
                      ) : (
                        <ImagePlaceholder name={cert.title} className="h-full w-full" />
                      )}
                    </div>
                    <div className="flex flex-col justify-center p-6 md:p-10">
                      <p className="text-sm font-medium text-rose-ink">{cert.issuer}</p>
                      <h3 className="mt-2 text-3xl">{cert.title}</h3>
                      {cert.status === 'in-progress' && (
                        <p className="mt-3 text-sm text-muted-foreground">In progress</p>
                      )}
                      {cert.description && (
                        <p className="mt-4 leading-relaxed text-muted-foreground">{cert.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous certification" className="carousel-button">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next certification" className="carousel-button">
                <ChevronRight size={20} aria-hidden="true" />
              </button>

              <p className="text-sm tabular-nums text-muted-foreground sm:hidden" aria-hidden="true">
                {current + 1} / {total}
              </p>
              <ul className="hidden items-center sm:flex">
                {certifications.map((cert, index) => (
                  <li key={cert.id}>
                    <button
                      type="button"
                      onClick={() => setCurrent(index)}
                      aria-label={cert.title}
                      aria-current={index === current ? 'true' : undefined}
                      className="group flex h-8 w-9 items-center px-1"
                    >
                      <span
                        className={cn(
                          'h-1 w-full rounded-full transition-colors',
                          index === current ? 'bg-rose-ink' : 'bg-charcoal/20 group-hover:bg-charcoal/40'
                        )}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Certifications;
