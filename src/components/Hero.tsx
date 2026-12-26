import { useEffect, useRef, type MouseEvent } from 'react';
import { media } from '../media';
import { scrollToTarget } from '../scroll';
import { HeroDock } from './HeroDock';

type HeroProps = {
  onAsk: (question?: string) => void;
};

export function Hero({ onAsk }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      video.pause();
      video.removeAttribute('autoplay');
      return;
    }
    const play = () => {
      void video.play().catch(() => undefined);
    };
    play();
    video.addEventListener('canplay', play);
    return () => video.removeEventListener('canplay', play);
  }, []);

  return (
    <section className="hero chapter" id="top" aria-labelledby="hero-title">
      <video
        ref={videoRef}
        className="hero-media"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={media.heroPoster}
        aria-hidden="true"
      >
        <source src={media.heroVideo} type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="eyebrow light">Under construction · Allentown / West Village, Buffalo</p>
        <h1 id="hero-title">
          <span className="ed-line">
            <span>147 West</span>
          </span>
          <span className="ed-line">
            <em>Tupper</em>
          </span>
        </h1>
        <div className="hero-bottom">
          <p>Forty-two apartments at the northwest corner of South Elmwood Avenue and West Tupper Street.</p>
          <a
            className="hero-cta"
            href="#waitlist"
            onClick={(event: MouseEvent<HTMLAnchorElement>) => {
              event.preventDefault();
              scrollToTarget('#waitlist');
            }}
          >
            Join the VIP waitlist
          </a>
        </div>
        <span className="artist-tag">Artist’s impression</span>
        <HeroDock onAsk={onAsk} />
      </div>
    </section>
  );
}
