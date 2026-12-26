import { layouts, places } from '../content';
import { media, picture } from '../media';
import { SectionNumber } from './SectionNumber';

function FrameImage({
  full,
  small,
  alt,
  position,
}: {
  full: string;
  small: string;
  alt: string;
  position?: string;
}) {
  const pic = picture(full, small);
  return (
    <img
      src={pic.src}
      srcSet={pic.srcSet}
      sizes={pic.sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

export function Proposition() {
  return (
    <section className="cine chapter" id="proposition" aria-labelledby="proposition-title">
      <SectionNumber num="01" label="The proposition" />
      <FrameImage
        full={media.exterior}
        small={media.exteriorSm}
        alt="Cream-brick corner building at South Elmwood Avenue and West Tupper Street"
        position="62% center"
      />
      <div className="shade" />
      <div className="copy">
        <div className="inner">
          <p className="eyebrow">Chris Wan · Dyno Group</p>
          <h2 id="proposition-title">
            <span className="ed-line">
              <span>Leave the ordinary.</span>
            </span>
            <span className="ed-line">
              <em>Keep the street.</em>
            </span>
          </h2>
          <p className="lede">
            A $10 million mixed-use development by Chris Wan and Dyno Group. Two 4-story buildings,
            connected at the upper levels mid-block, in light cream brick with arched ground-floor
            openings and a recreated 19th-century facade along Trinity Place, honoring 44 Trinity Place.
            Designed by Studio V Architecture and Silvestri Architects. Under construction.
          </p>
        </div>
        <div className="figs">
          <div className="fig">
            <strong>42</strong>
            <span>Apartments</span>
          </div>
          <div className="fig">
            <strong>14,960</strong>
            <span>Sq. ft. commercial</span>
          </div>
          <div className="fig">
            <strong>73</strong>
            <span>Parking spaces</span>
          </div>
        </div>
      </div>
      <span className="artist-tag">Artist’s impression</span>
    </section>
  );
}

export function Residences() {
  return (
    <>
      <section className="cine chapter" id="residences" aria-labelledby="residences-title">
        <SectionNumber num="02" label="The residences" />
        <FrameImage
          full={media.living}
          small={media.livingSm}
          alt="Living room with tall windows toward brick streetscape"
        />
        <div className="shade" />
        <div className="copy">
          <div className="inner">
            <p className="eyebrow">Studio, one bedroom, two bedroom</p>
            <h2 id="residences-title">
              <span className="ed-line">
                <span>Rooms with</span>
              </span>
              <span className="ed-line">
                <em>the street outside.</em>
              </span>
            </h2>
            <p className="lede">
              Forty-two apartments in Studio, 1-Bedroom, and 2-Bedroom layouts. Exact floor plans
              and square footages will be shared first with VIP Waitlist members.
            </p>
          </div>
          <div className="figs">
            <div className="fig">
              <strong>Studio</strong>
              <span>Layout</span>
            </div>
            <div className="fig">
              <strong>1 Bed</strong>
              <span>Layout</span>
            </div>
            <div className="fig">
              <strong>2 Bed</strong>
              <span>Layout</span>
            </div>
          </div>
        </div>
        <span className="artist-tag">Artist’s impression</span>
      </section>

      <section className="paper chapter layouts" aria-labelledby="layouts-title">
        <p className="eyebrow dark">The layouts</p>
        <h2 id="layouts-title">
          <span className="ed-line">
            <span>Three ways</span>
          </span>
          <span className="ed-line">
            <em>to live here.</em>
          </span>
        </h2>
        <ol className="layout-list">
          {layouts.map((layout, index) => (
            <li key={layout.name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{layout.name}</h3>
                <p>{layout.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="cine chapter" id="bedroom" aria-labelledby="bedroom-title">
        <FrameImage full={media.bedroom} small={media.bedroomSm} alt="Artist’s impression of a bedroom" />
        <div className="shade" />
        <div className="copy">
          <div className="inner">
            <p className="eyebrow">The primary room</p>
            <h2 id="bedroom-title">
              <span className="ed-line">
                <span>Quiet light.</span>
              </span>
              <span className="ed-line">
                <em>A room of one’s own.</em>
              </span>
            </h2>
            <p className="lede">An artist’s impression of a bedroom. Final finishes have not been publicly announced.</p>
          </div>
        </div>
        <span className="artist-tag">Artist’s impression</span>
      </section>
    </>
  );
}

export function Finishes() {
  return (
    <>
      <section className="cine chapter finishes" id="finishes" aria-labelledby="finishes-title">
        <SectionNumber num="03" label="The finishes" />
        <FrameImage full={media.kitchen} small={media.kitchenSm} alt="Kitchen with pale oak joinery and a stone island" />
        <div className="shade" />
        <div className="copy">
          <div className="inner">
            <p className="eyebrow">Tactile by nature</p>
            <h2 id="finishes-title">
              <span className="ed-line">
                <span>Details you feel</span>
              </span>
              <span className="ed-line">
                <em>before you notice.</em>
              </span>
            </h2>
            <p className="lede">
              An artist’s impression of a kitchen. Final finishes have not been publicly announced
              and will be shared first with VIP Waitlist members.
            </p>
          </div>
        </div>
        <span className="artist-tag">Artist’s impression</span>
      </section>

      <section className="cine chapter" id="bath" aria-labelledby="bath-title">
        <FrameImage full={media.bath} small={media.bathSm} alt="Artist’s impression of a bathroom with a stone vanity and glass shower" />
        <div className="shade" />
        <div className="copy">
          <div className="inner">
            <p className="eyebrow">The bath</p>
            <h2 id="bath-title">
              <span className="ed-line">
                <span>Stone, oak,</span>
              </span>
              <span className="ed-line">
                <em>and still water.</em>
              </span>
            </h2>
            <p className="lede">An artist’s impression of a bath. Final finishes have not been publicly announced.</p>
          </div>
        </div>
        <span className="artist-tag">Artist’s impression</span>
      </section>
    </>
  );
}

export function Community() {
  const lead = places[0];
  return (
    <>
      <section className="place chapter" id="community" aria-labelledby="community-title">
        <FrameImage full={media.allentown} small={media.allentownSm} alt={lead.alt} position="center 40%" />
        <div className="place-shade" />
        <SectionNumber num="04" label="The place" />
        <div className="place-grid">
          <div>
            <p className="eyebrow">Keep your neighbourhood</p>
            <h2 id="community-title">
              <span className="ed-line">
                <span>Your life,</span>
              </span>
              <span className="ed-line">
                <em>still yours.</em>
              </span>
            </h2>
          </div>
          <div className="place-copy">
            <p>
              147 West Tupper sits in Allentown / West Village. Nearby destinations include Elmwood
              Village, Shea's Performing Arts Center and the Theatre District, the Allen / Medical
              Campus Metro Rail station, Buffalo Niagara Medical Campus and Roswell Park, and
              Downtown Buffalo and Canalside.
            </p>
            <ul>
              <li>
                {lead.name}
                <span>{lead.time}</span>
              </li>
              <li>
                Precinct plan
                <span>9 marked places</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="location-line">
          <span>147 West Tupper</span>
          <i />
          <span>Allentown / West Village</span>
          <i />
          <span>Buffalo, NY 14201</span>
        </div>
      </section>
    </>
  );
}
