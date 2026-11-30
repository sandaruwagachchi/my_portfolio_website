import { LazyMotion, domAnimation } from 'framer-motion';
import { useReveal } from './hooks/useReveal';
import { useCardGlow } from './hooks/useCardGlow';
import Navbar from './components/Navbar/Navbar';
import CustomCursor from './components/CustomCursor';
import Toast from './components/Toast';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import GitHubSection from './sections/GitHub/GitHubSection';
import Education from './sections/Education/Education';
import Certifications from './sections/Certifications/Certifications';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';

function App() {
  useReveal();
  useCardGlow();

  return (
    <LazyMotion features={domAnimation} strict>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GitHubSection />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <Toast />
      <CustomCursor />
    </LazyMotion>
  );
}

export default App;
