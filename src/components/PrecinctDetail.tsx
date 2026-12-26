import { createPortal } from 'react-dom';
import { pinById, pinIndex, precinctPins } from '../precinct';
import { picture } from '../media';
import { SectionNumber } from './SectionNumber';
import { Waitlist } from './Waitlist';

type PrecinctDetailProps = {
  id: string;
  onBack: () => void;
  onOpen: (id: string) => void;
};

export function PrecinctDetail({ id, onBack, onOpen }: PrecinctDetailProps) {
  const pin = pinById(id);
  if (!pin) return null;
  const index = pinIndex(pin.id);
  const prev = precinctPins[(index - 1 + precinctPins.length) % precinctPins.length];
  const next = precinctPins[(index + 1) % precinctPins.length];
  const hero = picture(pin.image, pin.imageSm);
  const second = picture(pin.secondImage, pin.secondImageSm);
  const concept = (src: string) =>
    /living|kitchen|bedroom|bath|exterior|arched-corner-retail|south-elmwood-entrance|trinity-place-facade|midblock-bridge|landscaped-courtyard/.test(src);

  const nav = (
    <div className="detail-nav">
      <button type="button" onClick={onBack}>
        Back to Precinct Map
      </button>
      <div>
        <button type="button" onClick={() => onOpen(prev.id)}>
          Previous
        </button>
        <button type="button" onClick={() => onOpen(next.id)}>
          Next
        </button>
      </div>
    </div>
  );

  return (
    <article className="precinct-detail" aria-labelledby="detail-title">
      <section className="detail-hero chapter cine">
        <img src={hero.src} srcSet={hero.srcSet} sizes={hero.sizes} alt={pin.alt} />
        <div className="shade" />
        <SectionNumber num={pin.id} label="The precinct" />
        <div className="copy">
          <div className="inner">
            <p className="eyebrow">{pin.eyebrow}</p>
            <h1 id="detail-title">
              <span className="ed-line">
                <span>
                  {pin.id} — {pin.title}
                </span>
              </span>
              <span className="ed-line">
                <em>{pin.id === '09' ? pin.preview : pin.story[1]}</em>
              </span>
            </h1>
            <p className="lede">{pin.lede}</p>
          </div>
        </div>
        {concept(pin.image) ? <span className="artist-tag">Artist’s impression</span> : null}
      </section>

      <section className="paper chapter detail-story" aria-labelledby="detail-story-title">
        <p className="eyebrow dark">{pin.short}</p>
        <h2 id="detail-story-title">
          <span className="ed-line">
            <span>{pin.story[0]}</span>
          </span>
          <span className="ed-line">
            <em>{pin.story[1]}</em>
          </span>
        </h2>
        <div className="detail-copy">
          <p>{pin.narrative}</p>
        </div>
        <dl className="detail-facts">
          {pin.details.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cine chapter detail-photo" aria-label={`${pin.title} in context`}>
        <img src={second.src} srcSet={second.srcSet} sizes={second.sizes} alt={pin.secondAlt} loading="lazy" decoding="async" />
        <div className="shade" />
        <div className="copy">
          <div className="inner">
            <p className="eyebrow">In context</p>
            <h2>
              <span className="ed-line">
                <span>{pin.context[0]}</span>
              </span>
              <span className="ed-line">
                <em>{pin.context[1]}</em>
              </span>
            </h2>
            <p className="lede">{pin.contextLede}</p>
          </div>
        </div>
        {concept(pin.secondImage) ? <span className="artist-tag">Artist’s impression</span> : null}
      </section>

      <Waitlist commercial={Boolean(pin.commercial)} />
      {createPortal(nav, document.body)}
    </article>
  );
}
