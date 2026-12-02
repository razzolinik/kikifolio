import { useEffect, useRef, useState } from 'react';
import { Eye, X } from 'lucide-react';
import { certifications, type Certification } from '@/data/certifications';
import { education, studyingNow } from '@/data/education';
import { useInView } from '@/hooks/useInView';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const Progress = ({ passed, total, gpa }: { passed: number; total: number; gpa?: string }) => {
  const { ref, isVisible } = useInView();

  return (
    <div ref={ref} data-visible={isVisible} className="mt-3 max-w-sm">
      <p className="text-sm">
        {passed} of {total} subjects passed{gpa && `, GPA ${gpa}`}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-pink-light" aria-hidden="true">
        <div className="grow-x h-full rounded-full bg-crimson" style={{ width: `${(passed / total) * 100}%` }} />
      </div>
    </div>
  );
};

const CertificateDialog = ({ certificate, onClose }: { certificate: Certification | null; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (certificate) ref.current?.showModal();
    else ref.current?.close();
  }, [certificate]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={certificate?.title}
      className="m-auto max-h-[92vh] max-w-[min(92vw,56rem)] rounded-2xl bg-cream p-0 backdrop:bg-charcoal/80"
    >
      {certificate?.image && (
        <div className="p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-6">
            <p className="font-display text-2xl">{certificate.title}</p>
            <button type="button" onClick={onClose} aria-label="Close" className="p-2">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <img {...certificate.image} className="mx-auto h-auto max-h-[74vh] w-auto max-w-full rounded-lg" />
        </div>
      )}
    </dialog>
  );
};

const Education = () => {
  const [open, setOpen] = useState<Certification | null>(null);

  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHeading index={3}>
          Education <span className="italic">& certifications</span>
        </SectionHeading>

        <ScrollReveal>
          <ul>
            {education.map((item) => (
              <li key={item.id} className="grid gap-x-10 gap-y-1 border-t border-border py-6 md:grid-cols-[9rem_1fr]">
                <p className="text-sm text-muted-foreground md:pt-2.5">{item.year}</p>
                <div>
                  <h3 className="text-2xl md:text-3xl">{item.title}</h3>
                  <p className="mt-1 font-medium text-rose-ink">{item.institution}</p>
                  {item.line && <p className="mt-1 max-w-2xl text-muted-foreground">{item.line}</p>}
                  {item.progress && <Progress {...item.progress} />}
                </div>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal className="mt-14 md:ml-[11.5rem]">
          <h3 id="certifications" className="text-2xl italic">Certifications</h3>
          <ul className="mt-4">
            {certifications.map((cert) => (
              <li key={cert.id} className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 border-t border-border py-3">
                <span className="text-sm text-muted-foreground">
                  {cert.status === 'in-progress' ? 'Now' : cert.year}
                </span>
                <p>
                  <span className="font-medium">{cert.title}</span>{' '}
                  <span className="text-muted-foreground">
                    {cert.issuer}
                    {cert.status === 'in-progress' && ', in progress'}
                    {cert.line && `. ${cert.line}`}
                  </span>
                </p>
                {cert.image && (
                  <button type="button" onClick={() => setOpen(cert)} className="text-link text-sm">
                    <Eye size={16} aria-hidden="true" />
                    <span>View<span className="sr-only"> certificate: {cert.title}</span></span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="border-t border-border pt-4 text-sm text-muted-foreground">
            Also studying {studyingNow.slice(0, -1).join(', ')} and {studyingNow[studyingNow.length - 1]}.
          </p>
        </ScrollReveal>
      </div>

      <CertificateDialog certificate={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default Education;
