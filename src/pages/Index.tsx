import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import CaseStudy from '@/components/CaseStudy';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { usePageMotion } from '@/hooks/usePageMotion';

const Index = () => {
  usePageMotion();

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-xl bg-charcoal px-5 py-3 text-cream focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Education />
        <Skills />
        <Experience />
        <CaseStudy />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
