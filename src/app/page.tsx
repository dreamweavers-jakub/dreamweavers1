import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Camp from '@/components/sections/Camp';
import Gallery from '@/components/sections/Gallery';
import Parents from '@/components/sections/Parents';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Camp />
        <Gallery />
        <Parents />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
