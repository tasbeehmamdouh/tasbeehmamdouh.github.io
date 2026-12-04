import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Experience } from '../components/Experience';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Nav } from '../components/Nav';
import { Work } from '../components/Work';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta(null);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
