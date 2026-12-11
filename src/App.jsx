import { LangProvider } from './contexts/LangContext';
import { Nav } from './components/nav/Nav';
import { Hero } from './components/hero/Hero';
import { Metrics } from './components/metrics/Metrics';
import { About } from './components/about/About';
import { Projects } from './components/projects/Projects';
import { Experience } from './components/experience/Experience';
import { Stack } from './components/stack/Stack';
import { Contact } from './components/contact/Contact';

function App() {
  return (
    <LangProvider>
      <Nav />
      <main>
        <Hero />
        <Metrics />
        <About />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
      </main>
    </LangProvider>
  );
}

export default App;
