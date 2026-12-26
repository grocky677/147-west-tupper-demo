import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => window.matchMedia('(max-width: 800px)').matches;

export function scrollToTarget(target: string | Element, offset = 'top top', smooth = true) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const animate = smooth && !reduceMotion();
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(el, animate, offset);
  else el.scrollIntoView({ behavior: animate ? 'smooth' : 'auto', block: 'start' });
}

function precinctOffset() {
  const el = document.querySelector<HTMLElement>('#precinct');
  return el ? Math.max(0, el.offsetTop) : null;
}

let precinctHold = 0;
let precinctHoldUntil = 0;
let precinctSnap = false;
let precinctObserver: MutationObserver | null = null;

function precinctHoldActive() {
  return (
    performance.now() <= precinctHoldUntil &&
    window.location.hash === '#precinct' &&
    !document.querySelector('.precinct-detail')
  );
}

function snapPrecinctScroll() {
  if (!precinctHoldActive() || precinctSnap) return;
  const y = precinctOffset();
  if (y == null) return;
  precinctSnap = true;
  const smoother = ScrollSmoother.get();
  const visual = document.querySelector('#precinct')?.getBoundingClientRect().top ?? 0;
  if (smoother && (Math.abs(smoother.scrollTop() - y) > 1 || Math.abs(visual) > 2)) smoother.scrollTop(y);
  if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
  precinctSnap = false;
}

function releasePrecinctHold() {
  precinctHoldUntil = 0;
  stopPrecinctHold();
}

function stopPrecinctHold() {
  window.cancelAnimationFrame(precinctHold);
  precinctHold = 0;
  precinctObserver?.disconnect();
  precinctObserver = null;
  window.removeEventListener('wheel', releasePrecinctHold);
  window.removeEventListener('touchmove', releasePrecinctHold);
  window.removeEventListener('keydown', releasePrecinctHold);
}

function holdPrecinctScroll() {
  if (!precinctHoldActive()) {
    stopPrecinctHold();
    return;
  }
  snapPrecinctScroll();
  precinctHold = window.requestAnimationFrame(holdPrecinctScroll);
}

export function scrollToPrecinctNow() {
  const y = precinctOffset();
  if (y == null) return;
  const smoother = ScrollSmoother.get();
  if (smoother) {
    // Layout offset, not ScrollTrigger bounds: the return zoom scales the map
    // and makes smoother.scrollTo() land short of Section 05.
    smoother.scrollTop(y);
  }
  if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
  precinctHoldUntil = performance.now() + 1100;
  stopPrecinctHold();
  const content = document.querySelector('#smooth-content');
  if (content) {
    precinctObserver = new MutationObserver(() => snapPrecinctScroll());
    precinctObserver.observe(content, { attributes: true, attributeFilter: ['style'] });
  }
  window.addEventListener('wheel', releasePrecinctHold, { passive: true });
  window.addEventListener('touchmove', releasePrecinctHold, { passive: true });
  window.addEventListener('keydown', releasePrecinctHold);
  precinctHold = window.requestAnimationFrame(holdPrecinctScroll);
}

export function scrollToTop() {
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(0, false);
  else window.scrollTo(0, 0);
}

function chapterReveal(section: HTMLElement) {
  const lines = [...section.querySelectorAll<HTMLElement>('.ed-line > *')];
  const copy = [...section.querySelectorAll<HTMLElement>('p.lede, .place-copy p, .detail-copy p, .layout-list p')];
  const figs = section.querySelector<HTMLElement>('.figs');
  const lists = [...section.querySelectorAll<HTMLElement>('.place-copy ul, .layout-list, .detail-facts')];
  const snText = section.querySelector<HTMLElement>('.sn-text');
  const snNum = section.querySelector<HTMLElement>('.sn-num');
  const dir = (index: number) => (index % 2 ? 1 : -1) * Math.max(window.innerWidth, 1) * 0.28;
  const blur = mobile() ? {} : { filter: 'blur(6px)' };
  const clearBlur = mobile() ? {} : { filter: 'blur(0px)' };
  const mapChapter = section.classList.contains('map-chapter');
  const contact = section.classList.contains('contact-chapter');
  const detailChapter = Boolean(section.closest('.precinct-detail'));
  // Detail chapters are shorter than the viewport and have no section snap, so a
  // scrubbed blur/fade can leave story copy half-hidden while it is on screen.
  const playOnce = mapChapter || detailChapter;

  const tl = gsap.timeline({
    scrollTrigger: playOnce
      ? {
          trigger: section,
          start: 'top 78%',
          toggleActions: 'play none none none',
        }
      : {
          trigger: section,
          start: 'top 50%',
          end: 'top -50%',
          scrub: 2.5,
        },
  });

  if (snText) {
    tl.fromTo(snText, { yPercent: -240, ...blur }, { yPercent: 0, ...clearBlur, duration: 1.4, ease: 'power3.out' }, 0);
  }
  if (snNum) {
    tl.fromTo(snNum, { yPercent: 110, ...blur }, { yPercent: 0, ...clearBlur, duration: 2.4, ease: 'power3.out' }, 0.9);
  }
  lines.forEach((line, index) => {
    tl.fromTo(
      line,
      { x: dir(index), opacity: 0 },
      { x: 0, opacity: 1, duration: playOnce ? 1.6 : 4.4, ease: 'power3.out' },
      0.1 + index * 0.12,
    );
    if (!mobile()) {
      tl.fromTo(
        line,
        { filter: 'blur(22px)' },
        { filter: 'blur(0px)', duration: playOnce ? 1.5 : 4.5, ease: 'power1.out' },
        index * 0.12,
      );
    }
  });
  const visibleEyebrows = [...section.querySelectorAll<HTMLElement>('.eyebrow')].filter(
    (el) => !el.closest('.figs') && !el.closest('.cf-form'),
  );
  if (visibleEyebrows.length) {
    tl.fromTo(
      visibleEyebrows,
      { x: 220, opacity: 0, ...(mobile() ? {} : { filter: 'blur(9px)' }) },
      { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1.8, stagger: 0.15, ease: 'power3.out' },
      1.6,
    );
  }
  if (copy.length) {
    tl.fromTo(
      copy,
      { y: 46, opacity: 0, ...(mobile() ? {} : { filter: 'blur(7px)' }) },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 2.2, stagger: 0.12, ease: 'power2.out' },
      1.7,
    );
  }
  if (figs) {
    tl.fromTo(
      figs,
      { y: -110, opacity: 0, ...(mobile() ? {} : { filter: 'blur(7px)' }) },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 2.6, ease: 'power2.out' },
      1.5,
    );
  }
  if (lists.length) {
    tl.fromTo(
      lists,
      { y: 60, opacity: 0, ...(mobile() ? {} : { filter: 'blur(7px)' }) },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 2.3, stagger: 0.18, ease: 'power2.out' },
      1.9,
    );
  }

  if (!playOnce && !contact) {
    const fade = [
      ...lines,
      ...visibleEyebrows,
      ...copy,
      ...(figs ? [figs] : []),
      ...lists,
      ...(snText ? [snText] : []),
      ...(snNum ? [snNum] : []),
    ];
    if (fade.length) {
      tl.to(
        fade,
        {
          x: (index: number) => (index % 2 ? -1 : 1) * Math.max(window.innerWidth, 1) * 0.08,
          opacity: 0,
          ...(mobile() ? {} : { filter: 'blur(12px)' }),
          duration: 2.4,
          ease: 'power2.in',
          stagger: 0.04,
        },
        '+=1.6',
      );
    }
  }
}

function parallaxMedia(section: HTMLElement) {
  const media = section.querySelectorAll<HTMLElement>(':scope > img, :scope > video, .hero-media, .detail-hero > img');
  media.forEach((node) => {
    gsap.fromTo(
      node,
      { scale: 1.12, yPercent: -6 },
      {
        scale: 1.02,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      },
    );
  });
}

function snapSections() {
  return [...document.querySelectorAll<HTMLElement>('#smooth-content .chapter, #smooth-content .site-footer')];
}

function currentSnapIndex(sections: HTMLElement[], y: number) {
  let index = 0;
  sections.forEach((section, i) => {
    if (section.offsetTop <= y + window.innerHeight * 0.28) index = i;
  });
  return index;
}

function startSectionSnap(smoother: ScrollSmoother) {
  if (mobile() || reduceMotion() || document.querySelector('.precinct-detail')) {
    return () => undefined;
  }

  let locked = false;
  let acc = 0;
  let settle = 0;
  let unlock = 0;

  const go = (direction: number) => {
    const sections = snapSections();
    if (!sections.length) return;
    const y = smoother.scrollTop();
    const index = currentSnapIndex(sections, y);
    const next = Math.max(0, Math.min(sections.length - 1, index + direction));
    if (next === index && direction !== 0) {
      const section = sections[index];
      const atStart = y <= section.offsetTop + 4;
      const atEnd = y + window.innerHeight >= section.offsetTop + section.offsetHeight - 4;
      if ((direction < 0 && atStart) || (direction > 0 && atEnd) || next === index) {
        if (next === index) return;
      }
    }
    locked = true;
    smoother.scrollTo(sections[next], true, 'top top');
    window.clearTimeout(unlock);
    unlock = window.setTimeout(() => {
      locked = false;
    }, 1080);
  };

  const tallFree = (delta: number) => {
    const sections = snapSections();
    const y = smoother.scrollTop();
    const section = sections[currentSnapIndex(sections, y)];
    if (!section || section.offsetHeight <= window.innerHeight * 1.12) return false;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (delta > 0 && y + window.innerHeight < bottom - 10) return true;
    if (delta < 0 && y > top + 10) return true;
    return false;
  };

  const onWheel = (event: WheelEvent) => {
    if (document.body.classList.contains('menu-open')) return;
    if (document.querySelector('.assistant-layer')) return;
    if (locked) {
      event.preventDefault();
      return;
    }
    if (tallFree(event.deltaY)) return;
    event.preventDefault();
    event.stopPropagation();
    acc += event.deltaY;
    window.clearTimeout(settle);
    settle = window.setTimeout(() => {
      const delta = acc;
      acc = 0;
      if (Math.abs(delta) < 14) return;
      go(delta > 0 ? 1 : -1);
    }, 64);
  };

  const onKey = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
    if (document.body.classList.contains('menu-open')) return;
    const down = event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ';
    const up = event.key === 'ArrowUp' || event.key === 'PageUp';
    if (!down && !up) return;
    if (tallFree(down ? 40 : -40)) return;
    event.preventDefault();
    if (locked) return;
    go(down ? 1 : -1);
  };

  window.addEventListener('wheel', onWheel, { passive: false, capture: true });
  window.addEventListener('keydown', onKey);
  return () => {
    window.removeEventListener('wheel', onWheel, { capture: true } as EventListenerOptions);
    window.removeEventListener('keydown', onKey);
    window.clearTimeout(settle);
    window.clearTimeout(unlock);
  };
}

export function startScrollMotion() {
  document.documentElement.classList.add('gsap-on');

  if (reduceMotion()) {
    gsap.set('.ed-line > *, .sn-num, .sn-text, .eyebrow, .lede, .figs', { clearProps: 'all', opacity: 1 });
    return () => {
      document.documentElement.classList.remove('gsap-on');
    };
  }

  const smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 0.8,
    smoothTouch: 0.1,
    effects: false,
    normalizeScroll: false,
  });

  if (!document.querySelector('.precinct-detail') && window.location.hash === '#precinct') {
    scrollToPrecinctNow();
  }

  const ctx = gsap.context(() => {
    const hero = document.querySelector<HTMLElement>('.hero');
    if (hero) {
      const heroLines = hero.querySelectorAll<HTMLElement>('.ed-line > *');
      gsap.fromTo(
        heroLines,
        { x: (index: number) => (index % 2 ? 80 : -80), opacity: 0, filter: mobile() ? 'none' : 'blur(16px)' },
        { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1.8, stagger: 0.16, ease: 'power3.out', delay: 0.15 },
      );
      gsap.fromTo(
        hero.querySelectorAll('.hero-copy .eyebrow, .hero-bottom, .hero-dock'),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: 'power3.out', delay: 0.35 },
      );
      parallaxMedia(hero);
    }

    document.querySelectorAll<HTMLElement>('.chapter').forEach((section) => {
      if (section.classList.contains('hero')) return;
      // The waitlist sits at the end of the page, so a scrubbed blur reveal can
      // stall before it clears. Keep "Register your interest" fully sharp.
      if (!section.classList.contains('contact-chapter')) chapterReveal(section);
      if (!section.classList.contains('map-chapter')) parallaxMedia(section);
      if (section.closest('.precinct-detail') && section.getBoundingClientRect().top < window.innerHeight * 0.78) {
        const trigger = ScrollTrigger.getAll().find((item) => item.trigger === section);
        trigger?.animation?.play();
      }
    });

    const map = document.querySelector<HTMLElement>('.map-chapter');
    if (map) {
      const pins = map.querySelectorAll('.pin');
      gsap.fromTo(
        pins,
        { x: (index: number) => (index % 2 ? 1 : -1) * Math.max(window.innerWidth, 1) * 0.08, scale: 0.45, opacity: 0 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: map,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        },
      );
      if (map.getBoundingClientRect().top < window.innerHeight * 0.92) {
        gsap.to(pins, { x: 0, scale: 1, opacity: 1, duration: 0.7, stagger: 0.04, ease: 'power3.out' });
      }
    }
  });

  const stopSnap = startSectionSnap(smoother);

  const refresh = () => {
    ScrollTrigger.refresh();
    snapPrecinctScroll();
  };
  const onRefresh = () => snapPrecinctScroll();
  ScrollTrigger.addEventListener('refresh', onRefresh);
  window.addEventListener('load', refresh);
  window.addEventListener('resize', refresh);
  const fonts = document.fonts?.ready.then(refresh);
  const pinSafety = window.setTimeout(() => {
    const map = document.querySelector<HTMLElement>('.map-chapter');
    const pins = [...document.querySelectorAll<HTMLElement>('.pin')];
    if (!map || !pins.length) return;
    const hidden = pins.some((pin) => Number(getComputedStyle(pin).opacity) < 0.85);
    const box = map.getBoundingClientRect();
    if (hidden && box.bottom > 80 && box.top < window.innerHeight) {
      gsap.to(pins, { x: 0, scale: 1, opacity: 1, duration: 0.45, stagger: 0.03, ease: 'power3.out' });
    }
  }, 1600);

  return () => {
    window.removeEventListener('load', refresh);
    window.removeEventListener('resize', refresh);
    ScrollTrigger.removeEventListener('refresh', onRefresh);
    window.clearTimeout(pinSafety);
    void fonts;
    stopSnap();
    ctx.revert();
    stopPrecinctHold();
    smoother.kill();
    document.documentElement.classList.remove('gsap-on');
  };
}
