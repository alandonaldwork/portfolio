import React, { useEffect, useState } from 'react';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { Cursor } from './components/Cursor';
import { Loader } from './components/Loader';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TerminalJournal } from './components/TerminalJournal';
import { Origin } from './components/Origin';
import { Story } from './components/Story';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
export function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);
  return (
    <SmoothScrollProvider>
      <Cursor />
      <Loader isLoading={isLoading} onComplete={() => setIsLoading(false)} />

      {!isLoading &&
        <>
          <ScrollProgressBar />
          <Navbar />
          <main>
            <Hero />
            <TerminalJournal />
            {/* <Origin /> */}
            <Story />
            <Skills />
            <Experience />
            <Projects />
            {/* <Education /> */}
            <Contact />
            <Footer />
          </main>
        </>
      }
    </SmoothScrollProvider>);

}