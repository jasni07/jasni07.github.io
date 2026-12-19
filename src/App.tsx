import { useState, type ReactNode } from 'react';
import BrowserWindow from './components/browser/BrowserWindow';
import { useSectionHistory } from './hooks/useSectionHistory';
import type { SectionId } from './data/sections';
import Home from './sections/Home';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Contact from './sections/Contact';

export default function App() {
  const nav = useSectionHistory();
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const refresh = () => {
    setLoading(true);
    window.setTimeout(() => {
      setReloadKey((k) => k + 1);
      setLoading(false);
    }, 450);
  };

  const pages: Record<SectionId, ReactNode> = {
    about: <Home onNavigate={nav.navigate} />,
    projects: <Projects />,
    experience: <Experience />,
    education: <Education />,
    contact: <Contact />,
  };

  return (
    <main className="stage">
      <BrowserWindow
        current={nav.current}
        onNavigate={nav.navigate}
        onBack={nav.back}
        onForward={nav.forward}
        onRefresh={refresh}
        canGoBack={nav.canGoBack}
        canGoForward={nav.canGoForward}
        loading={loading}
      >
        <div className="page" key={`${nav.current}-${reloadKey}`}>
          {pages[nav.current]}
        </div>
      </BrowserWindow>
      <p className="stage-caption">
        Built by Jasmine Ni with React &amp; TypeScript
      </p>
    </main>
  );
}
