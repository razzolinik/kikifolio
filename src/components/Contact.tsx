import { Mail, Linkedin, Github, MapPin, Phone, Download, type LucideIcon } from 'lucide-react';
import { cvLinkProps, site } from '@/data/site';
import ContactForm from './ContactForm';
import ScrollReveal from './ScrollReveal';

const channels: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'razzolinik', href: site.linkedin },
  { icon: Github, label: 'GitHub', value: '@razzolinik', href: site.github },
  { icon: Phone, label: 'WhatsApp', value: site.phone, href: site.whatsapp },
  { icon: MapPin, label: 'Location', value: site.location },
];

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-secondary text-secondary-foreground relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-display font-light mb-12">
            Let's <span className="italic">talk</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">
          <ScrollReveal>
            <ContactForm />
          </ScrollReveal>

          <ScrollReveal>
            <ul className="divide-y divide-cream/15 border-y border-cream/15">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <Icon className="w-5 h-5 text-pink shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-sm text-cream/70">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="font-medium break-words underline-offset-4 decoration-pink hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="font-medium">{value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <a {...cvLinkProps} className="inline-flex items-center gap-2 mt-8 text-pink font-medium underline underline-offset-4">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
