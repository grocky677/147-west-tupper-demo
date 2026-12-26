import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { PLAN, pinById, precinctPins, type PrecinctPin } from '../precinct';
import { media, picture } from '../media';
import { SectionNumber } from './SectionNumber';

type PrecinctProps = {
  onOpen: (id: string) => void;
  returnFrom?: string | null;
  onReturnDone?: () => void;
};

function pinStyle(x: number, y: number) {
  return {
    left: `${((x - PLAN.x) / PLAN.w) * 100}%`,
    top: `${((y - PLAN.y) / PLAN.h) * 100}%`,
  };
}

function previewAnchor(pin: PrecinctPin) {
  return {
    left: `${((pin.x - PLAN.x) / PLAN.w) * 100}%`,
    top: `${((pin.y - PLAN.y) / PLAN.h) * 100}%`,
  };
}

const routePairs = [
  ['01', '08'],
  ['08', '09'],
  ['03', '07'],
] as const;

function pinPercent(id: string) {
  const pin = pinById(id);
  if (!pin) return null;
  return {
    x: ((pin.x - PLAN.x) / PLAN.w) * 100,
    y: ((pin.y - PLAN.y) / PLAN.h) * 100,
  };
}

function AerialPlan() {
  const aerial = picture(media.precinctAerial, media.precinctAerialSm);
  return (
    <>
      <img
        className="precinct-aerial"
        src={aerial.src}
        srcSet={aerial.srcSet}
        sizes="100vw"
        alt="Golden-hour aerial view of 147 West Tupper Street, downtown Buffalo, City Hall, and the Lake Erie waterfront"
      />
      <svg className="precinct-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {routePairs.map(([from, to]) => {
          const start = pinPercent(from);
          const end = pinPercent(to);
          if (!start || !end) return null;
          return (
            <line
              key={`${from}-${to}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
    </>
  );
}

export function Precinct({ onOpen, returnFrom = null, onReturnDone }: PrecinctProps) {
  const [expanded, setExpanded] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [zooming, setZooming] = useState(Boolean(returnFrom));
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLElement>(null);
  const hoverPin = precinctPins.find((pin) => pin.id === hover) ?? null;
  const hoverPic = hoverPin ? picture(hoverPin.image, hoverPin.imageSm) : null;

  useLayoutEffect(() => {
    const card = previewRef.current;
    const stage = stageRef.current;
    if (!card || !stage || !hoverPin) return;
    const pin = stage.querySelector<HTMLElement>(`.pin[aria-label^="${hoverPin.id}"]`);
    if (!pin) return;
    const pinBox = pin.getBoundingClientRect();
    const stageBox = stage.getBoundingClientRect();
    const cardW = card.offsetWidth;
    const cardH = card.offsetHeight;
    const labels = [...stage.querySelectorAll<HTMLElement>('.pin-label')].map((label) => label.getBoundingClientRect());
    const overlapsLabel = (left: number, top: number) =>
      labels.some((box) => left < box.right + 6 && left + cardW > box.left - 6 && top < box.bottom + 6 && top + cardH > box.top - 6);
    const preferLeft = hoverPin.id === '09' || hoverPin.x > 62;
    const candidates = preferLeft
      ? [
          { left: pinBox.left - cardW - 12, top: pinBox.bottom + 12 },
          { left: pinBox.left - cardW - 12, top: pinBox.top - cardH - 12 },
          { left: pinBox.right + 12, top: pinBox.bottom + 12 },
          { left: pinBox.right + 12, top: pinBox.top - cardH - 12 },
        ]
      : [
          { left: pinBox.right + 12, top: pinBox.bottom + 12 },
          { left: pinBox.right + 12, top: pinBox.top - cardH - 12 },
          { left: pinBox.left - cardW - 12, top: pinBox.bottom + 12 },
          { left: pinBox.left - cardW - 12, top: pinBox.top - cardH - 12 },
        ];
    const fits = (left: number, top: number) =>
      left >= stageBox.left + 12 &&
      top >= stageBox.top + 78 &&
      left + cardW <= stageBox.right - 12 &&
      top + cardH <= stageBox.bottom - 12;
    const chosen =
      candidates.find((spot) => fits(spot.left, spot.top) && !overlapsLabel(spot.left, spot.top)) ??
      candidates.find((spot) => fits(spot.left, spot.top)) ??
      candidates[0];
    let left = Math.min(Math.max(chosen.left, stageBox.left + 12), stageBox.right - cardW - 12);
    let top = Math.min(Math.max(chosen.top, stageBox.top + 78), stageBox.bottom - cardH - 12);
    card.style.position = 'fixed';
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
    card.style.transform = 'none';
  }, [hoverPin]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  useEffect(() => {
    if (!returnFrom) return;
    const pin = pinById(returnFrom);
    const zoom = zoomRef.current;
    const veil = veilRef.current;
    const stage = stageRef.current;
    if (!pin || !zoom || !stage) {
      onReturnDone?.();
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const originX = ((pin.x - PLAN.x) / PLAN.w) * 100;
    const originY = ((pin.y - PLAN.y) / PLAN.h) * 100;
    stage.classList.add('is-zooming');
    gsap.set(zoom, { scale: reduce ? 1 : 2.5, transformOrigin: `${originX}% ${originY}%` });
    gsap.set(['.precinct-note', '.map-chapter .section-number', '.map-expand', '.pin-layer'], {
      opacity: reduce ? 1 : 0,
    });
    if (veil) gsap.set(veil, { opacity: reduce ? 0 : 0.55 });
    const tl = gsap.timeline({
      onComplete: () => {
        stage.classList.remove('is-zooming');
        setZooming(false);
        onReturnDone?.();
      },
    });
    if (veil) tl.to(veil, { opacity: 0, duration: reduce ? 0.01 : 0.45, ease: 'power2.out' }, 0);
    tl.to(zoom, { scale: 1, duration: reduce ? 0.01 : 0.86, ease: 'power3.inOut' }, 0);
    tl.to(
      ['.precinct-note', '.map-chapter .section-number', '.map-expand', '.pin-layer'],
      { opacity: 1, duration: reduce ? 0.01 : 0.5, ease: 'power2.out' },
      0.28,
    );
    return () => {
      tl.kill();
    };
  }, [returnFrom, onReturnDone]);

  const zoomToPin = (id: string) => {
    if (zooming) return;
    const pin = pinById(id);
    const zoom = zoomRef.current;
    const veil = veilRef.current;
    const stage = stageRef.current;
    if (!pin || !zoom || !stage) {
      onOpen(id);
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const originX = ((pin.x - PLAN.x) / PLAN.w) * 100;
    const originY = ((pin.y - PLAN.y) / PLAN.h) * 100;
    setZooming(true);
    stage.classList.add('is-zooming');
    gsap.set(zoom, { transformOrigin: `${originX}% ${originY}%` });
    const tl = gsap.timeline({
      onComplete: () => onOpen(id),
    });
    tl.to(
      ['.precinct-note', '.map-chapter .section-number', '.map-expand', '.pin-layer'],
      { opacity: 0, duration: reduce ? 0.01 : 0.42, ease: 'power2.in' },
      0,
    );
    tl.to(zoom, { scale: reduce ? 1 : 2.5, duration: reduce ? 0.01 : 0.86, ease: 'power3.inOut' }, 0);
    if (veil) tl.to(veil, { opacity: 1, duration: reduce ? 0.01 : 0.38, ease: 'power2.in' }, 0.48);
  };

  const stage = (
    <div className={`map-stage${expanded ? ' is-expanded' : ''}${zooming ? ' is-zooming' : ''}`} ref={stageRef}>
      <div className="map-canvas" ref={canvasRef}>
        <div className="map-zoom" ref={zoomRef}>
          <AerialPlan />
          <div className="map-scrim" />
          <div className="pin-layer">
            {precinctPins.map((item) => (
              <span key={item.id} className="pin-anchor" style={pinStyle(item.x, item.y)}>
                <button
                  className={`pin${hover === item.id ? ' is-active' : ''}`}
                  type="button"
                  aria-label={`${item.id} ${item.title}`}
                  onMouseEnter={() => setHover(item.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(item.id)}
                  onBlur={() => setHover(null)}
                  onClick={() => zoomToPin(item.id)}
                >
                  {item.id}
                </button>
                {item.mapLabel ? <span className={`pin-label pin-label-${item.labelShift ?? 'below'}`}>{item.mapLabel}</span> : null}
              </span>
            ))}
            {hoverPin && hoverPic && !zooming
              ? createPortal(
                  <aside className="pin-preview" ref={previewRef} style={previewAnchor(hoverPin)} aria-hidden="true">
                    <img src={hoverPic.src} srcSet={hoverPic.srcSet} sizes="204px" alt="" />
                    <div>
                      <span>{hoverPin.id}</span>
                      <strong>{hoverPin.title}</strong>
                      <em>{hoverPin.preview}</em>
                    </div>
                  </aside>,
                  document.body,
                )
              : null}
          </div>
        </div>
      </div>
      <SectionNumber num="05" label="The precinct" />
      <div className="precinct-note">
        <p className="dot-name" aria-hidden="true">{hoverPin ? hoverPin.short : ''}</p>
        <p className="eyebrow">Keep your community</p>
        <h2 id="precinct-title">
          <span className="ed-line"><span>A lifestyle</span></span>
          <span className="ed-line"><em>already alive.</em></span>
        </h2>
        <p className="lede">
          Forty-two apartments at South Elmwood and West Tupper, looking toward Downtown Buffalo, City Hall, and the Lake Erie waterfront. Click any pin to explore.
        </p>
      </div>
      <button
        className="map-expand"
        type="button"
        aria-label={expanded ? 'Exit full plan' : 'Expand the plan'}
        onClick={() => setExpanded((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {expanded ? (
            <>
              <polyline points="9 4 9 9 4 9" />
              <polyline points="15 20 15 15 20 15" />
              <line x1="9" y1="9" x2="4" y2="4" />
              <line x1="15" y1="15" x2="20" y2="20" />
            </>
          ) : (
            <>
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </>
          )}
        </svg>
      </button>
      <div className="map-zoom-veil" ref={veilRef} />
    </div>
  );

  return (
    <section className="map-chapter chapter" id="precinct" aria-labelledby="precinct-title">
      {expanded ? <div className="map-stage-spacer" /> : stage}
      {expanded ? createPortal(stage, document.body) : null}
    </section>
  );
}
