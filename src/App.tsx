import { useEffect, useLayoutEffect, useState } from 'react';
import { Assistant } from './components/Assistant';
import { Community, Finishes, Proposition, Residences } from './components/Chapters';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Precinct } from './components/Precinct';
import { PrecinctDetail } from './components/PrecinctDetail';
import { Waitlist } from './components/Waitlist';
import { pinById } from './precinct';
import { scrollToPrecinctNow, scrollToTarget, scrollToTop, startScrollMotion } from './scroll';

function spaceFromHash() {
  const match = window.location.hash.match(/^#precinct\/(\d{2})$/);
  return match && pinById(match[1]) ? match[1] : null;
}

export function App() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [seed, setSeed] = useState<string | null>(null);
  const [space, setSpace] = useState<string | null>(() => spaceFromHash());
  const [returnPin, setReturnPin] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setSpace(spaceFromHash());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useLayoutEffect(() => startScrollMotion(), [space]);

  useLayoutEffect(() => {
    if (space) return;
    if (window.location.hash !== '#precinct') return;
    scrollToPrecinctNow();
  }, [space]);

  useEffect(() => {
    if (space) {
      scrollToTop();
      return;
    }
    const hash = window.location.hash;
    if (!hash || hash === '#' || hash === '#precinct') return;
    const timer = window.setTimeout(() => scrollToTarget(hash), 80);
    return () => window.clearTimeout(timer);
  }, [space]);

  const openAssistant = (question?: string) => {
    setSeed(question ?? null);
    setAssistantOpen(true);
  };

  const openSpace = (id: string) => {
    window.location.hash = `precinct/${id}`;
  };

  const backToMap = () => {
    setReturnPin(space);
    window.location.hash = 'precinct';
  };

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header onAsk={() => openAssistant()} solid={Boolean(space)} />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="content">
            {space ? (
              <PrecinctDetail key={space} id={space} onBack={backToMap} onOpen={openSpace} />
            ) : (
              <>
                <Hero onAsk={openAssistant} />
                <Proposition />
                <Residences />
                <Finishes />
                <Community />
                <Precinct onOpen={openSpace} returnFrom={returnPin} onReturnDone={() => setReturnPin(null)} />
                <Waitlist commercial={false} />
              </>
            )}
          </main>
          <Footer />
        </div>
      </div>
      <Assistant
        open={assistantOpen}
        seed={seed}
        onClose={() => {
          setAssistantOpen(false);
          setSeed(null);
        }}
      />
    </>
  );
}
