import { Mail, Linkedin, Github, MapPin, type LucideIcon } from 'lucide-react';
import { site } from '@/data/site';
import ContactForm from './ContactForm';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const channels: { icon: LucideIcon; value: string; href?: string }[] = [
  { icon: Mail, value: site.email, href: `mailto:${site.email}` },
  { icon: Linkedin, value: 'LinkedIn', href: site.linkedin },
  { icon: Github, value: 'GitHub', href: site.github },
  { icon: MapPin, value: site.location },
];

const Contact = () => {
  return (
    <section id="contact" className="section relative overflow-hidden bg-pink-light">
      <div
        aria-hidden="true"
        data-parallax="0.08"
        className="disc -bottom-40 -left-32 h-[24rem] w-[24rem] bg-pink/70 md:h-[34rem] md:w-[34rem]"
      />

      <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <SectionHeading className="!mb-6">
            <span className="text-5xl md:text-7xl">
              Say <span className="italic text-rose-ink">hi</span>
            </span>
          </SectionHeading>

          <ScrollReveal>
            <p className="max-w-sm text-lg leading-relaxed">
              Hiring juniors, or stuck with something that should run on its own? Write to me.
            </p>

            <ul className="mt-8 space-y-4">
              {channels.map(({ icon: Icon, value, href }) => (
                <li key={value} className="flex items-center gap-3.5">
                  <Icon className="h-5 w-5 shrink-0 text-rose-ink" aria-hidden="true" />
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="min-w-0 break-words font-medium underline decoration-rose-ink/50 underline-offset-4 transition-colors hover:text-rose-ink"
                    >
                      {value}
                    </a>
                  ) : (
                    <span>{value}</span>
                  )}
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-sm text-sm leading-relaxed">
              I also take freelance work: small business websites, n8n automations and manual QA.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal slide>
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
