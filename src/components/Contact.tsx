import { Mail, Linkedin, Github, MapPin, Phone, Download, type LucideIcon } from 'lucide-react';
import { services } from '@/data/services';
import { cvLinkProps, site } from '@/data/site';
import ContactForm from './ContactForm';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const channels: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'razzolinik', href: site.linkedin },
  { icon: Github, label: 'GitHub', value: '@razzolinik', href: site.github },
  { icon: Phone, label: 'WhatsApp', value: site.phone, href: site.whatsapp },
  { icon: MapPin, label: 'Location', value: site.location },
];

const Contact = () => {
  return (
    <section id="contact" className="section on-dark bg-charcoal text-cream">
      <div className="wrap">
        <SectionHeading index={7}>
          Let's <span className="italic">talk</span>
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <ScrollReveal>
            <ContactForm />
          </ScrollReveal>

          <ScrollReveal>
            <ul className="divide-y divide-cream/15 border-y border-cream/15">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-pink" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-sm text-cream/70">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="break-words font-medium decoration-pink underline-offset-4 hover:underline"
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

            <a {...cvLinkProps} className="text-link mt-8">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-16 border-t border-cream/15 pt-10 md:mt-20">
          <h3 className="text-2xl">Also available for freelance</h3>
          <ul className="mt-5 grid gap-x-10 gap-y-4 text-cream/85 md:grid-cols-3">
            {services.map((service) => (
              <li key={service} className="leading-relaxed">{service}</li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
