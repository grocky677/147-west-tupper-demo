import { useEffect, useState, type MouseEvent } from 'react';
import { nav } from '../content';
import { scrollToTarget } from '../scroll';

type HeaderProps = {
  onAsk: () => void;
  solid?: boolean;
};

export function Header({ onAsk, solid = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const paper = scrolled || solid;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const close = () => setOpen(false);

  const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    close();
    if (window.location.hash.startsWith('#precinct/')) {
      event.preventDefault();
      window.location.hash = href.slice(1);
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    scrollToTarget(target);
    history.replaceState(null, '', href);
  };

  return (
    <>
      <header className={`site-header${paper ? ' scrolled' : ''}${open ? ' menu-shown' : ''}`}>
        <a className="wordmark" href="#top" onClick={(event) => go(event, '#top')}>
          147 West Tupper
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={(event) => go(event, item.href)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-ctas">
          <button className="pill" type="button" onClick={onAsk}>
            Ask AI Assistant
          </button>
          <a className="pill pill-solid" href="#waitlist" onClick={(event) => go(event, '#waitlist')}>
            Join VIP Waitlist
          </a>
        </div>
        <button
          className={`menu-button${open ? ' is-open' : ''}`}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      <div className={`mobile-menu${open ? ' open' : ''}`} hidden={!open}>
        <nav aria-label="Primary">
          {nav.map((item, index) => (
            <a key={item.href} href={item.href} onClick={(event) => go(event, item.href)}>
              <em>{String(index + 1).padStart(2, '0')}</em>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-ctas">
          <button
            className="pill"
            type="button"
            onClick={() => {
              close();
              onAsk();
            }}
          >
            Ask AI Assistant
          </button>
          <a className="pill pill-solid" href="#waitlist" onClick={(event) => go(event, '#waitlist')}>
            Join VIP Waitlist
          </a>
        </div>
      </div>
    </>
  );
}
