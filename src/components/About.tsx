import { Heart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <ScrollReveal className="order-last lg:order-first">
          <div className="relative flex aspect-[4/3] items-center justify-center rounded-2xl border border-pink/60 bg-pink-light sm:aspect-[5/2] lg:aspect-[4/5]">
            <span lang="ja" className="font-jp text-8xl text-charcoal md:text-9xl" aria-hidden="true">
              キキ
            </span>
            <p className="absolute -bottom-5 left-6 flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium">
              <Heart className="h-4 w-4 text-pink" fill="currentColor" aria-hidden="true" />
              Available for remote work
            </p>
          </div>
        </ScrollReveal>

        <div>
          <SectionHeading index={1}>I build web apps and the automations around them.</SectionHeading>
          <ScrollReveal>
            <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
              I'm Khiara, from Santiago del Estero, Argentina, finishing my Programming degree at UTN. Since June 2026
              I've been automating sales and support flows with n8n for MyMemoriesMedia, a photo and video company in
              the US. I like the parts users don't see: who can access what, what happens when a payment fails, how the
              next developer will understand the code. Looking for my first junior role, remote.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
