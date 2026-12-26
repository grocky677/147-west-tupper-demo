import { useEffect, useState, type FormEvent } from 'react';
import { media, picture } from '../media';

const STORAGE_KEY = 'tupper147.vip_waitlist.v2';
const UNITS = ['Studio', '1 Bedroom', '2 Bedroom'] as const;
const SPACES = ['Under 2,500 sq. ft.', '2,500–5,000 sq. ft.', '5,000+ sq. ft.', 'Full 14,960 sq. ft.'] as const;
const WINDOWS = ['When leasing opens', 'Flexible'] as const;

type Interest = 'residential' | 'commercial';

type Lead = {
  interest: Interest;
  name: string;
  email: string;
  phone: string;
  preference: string;
  businessType: string;
  timeframe: string;
  createdAt: string;
};

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const phoneOk = (value: string) => (value.match(/\d/g) ?? []).length >= 7;

function saveLead(lead: Lead) {
  const existing = readLeads();
  existing.push(lead);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

function readLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Lead[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

type WaitlistProps = {
  commercial: boolean;
};

export function Waitlist({ commercial }: WaitlistProps) {
  const [step, setStep] = useState(0);
  const [interest, setInterest] = useState<Interest>(commercial ? 'commercial' : 'residential');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preference, setPreference] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [timeframe, setTimeframe] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const pic = picture(media.living, media.livingSm);

  useEffect(() => {
    if (commercial) setInterest('commercial');
  }, [commercial]);

  const validate = (current: number) => {
    if (current === 0) {
      if (name.trim().length < 2) return 'Please enter your full name.';
      if (!emailOk(email.trim())) return 'Please enter a valid email.';
    }
    if (current === 1) {
      if (!phoneOk(phone)) return 'Please enter a phone number.';
    }
    if (current === 2) {
      if (interest === 'residential' && !preference) return 'Please choose a bedroom preference.';
      if (interest === 'commercial' && businessType.trim().length < 2) return 'Please enter a business type.';
      if (interest === 'commercial' && !preference) return 'Please choose an approximate size.';
      if (!timeframe) return 'Please choose when details should be shared.';
    }
    return '';
  };

  const next = () => {
    const message = validate(step);
    setError(message);
    if (!message) setStep((value) => value + 1);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step < 2) {
      next();
      return;
    }
    const message = validate(2);
    setError(message);
    if (message) return;
    saveLead({
      interest,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      preference,
      businessType: businessType.trim(),
      timeframe,
      createdAt: new Date().toISOString(),
    });
    setDone(true);
  };

  return (
    <section className="contact-chapter chapter" id="waitlist" aria-labelledby="waitlist-title">
      <img src={pic.src} srcSet={pic.srcSet} sizes={pic.sizes} alt="" loading="lazy" decoding="async" />
      <div className="cf-scrim" />
      <div className="contact-inner">
        <p className="eyebrow light">VIP waitlist</p>
        <h2 id="waitlist-title">
          <span className="ed-line">
            <span>Register your</span>
          </span>
          <span className="ed-line">
            <em>interest.</em>
          </span>
        </h2>
        {done ? (
          <div className="cf-success">
            <p className="cf-success-h">Thank you, {name.trim().split(' ')[0]}.</p>
            <p className="cf-success-p">
              Your {interest === 'commercial' ? 'retail' : 'residential'} interest is saved on this
              device. Final pricing, floor plans, and dates will be shared first with VIP Waitlist members.
            </p>
          </div>
        ) : (
          <>
            <ol className="cf-progress" aria-hidden="true">
              {['You', 'Reach you', 'Preference'].map((label, index) => (
                <li key={label} className={`cf-dot${index === step ? ' active' : ''}${index < step ? ' completed' : ''}`}>
                  <span>{label}</span>
                </li>
              ))}
            </ol>
            <form className="cf-form" onSubmit={submit} noValidate>
              {step === 0 && (
                <div className="cf-step active">
                  <div className="interest-toggle" role="group" aria-label="Interest type">
                    <button
                      type="button"
                      className={interest === 'residential' ? 'on' : ''}
                      onClick={() => {
                        setInterest('residential');
                        setPreference('');
                      }}
                    >
                      Residential
                    </button>
                    <button
                      type="button"
                      className={interest === 'commercial' ? 'on' : ''}
                      onClick={() => {
                        setInterest('commercial');
                        setPreference('');
                      }}
                    >
                      Commercial Retail
                    </button>
                  </div>
                  <p className="interest-note">
                    {interest === 'commercial'
                      ? 'Commercial Retail · 14,960 sq. ft. ground floor'
                      : 'Residential · Studio, 1 Bedroom, or 2 Bedroom'}
                  </p>
                  <div className="cf-field">
                    <label htmlFor="wl-name">Full name</label>
                    <input id="wl-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                    <i className="cf-line" />
                  </div>
                  <div className="cf-field">
                    <label htmlFor="wl-email">Email</label>
                    <input id="wl-email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <i className="cf-line" />
                  </div>
                </div>
              )}
              {step === 1 && (
                <div className="cf-step active">
                  <div className="cf-field">
                    <label htmlFor="wl-phone">Phone number</label>
                    <input id="wl-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <i className="cf-line" />
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="cf-step active">
                  {interest === 'residential' ? (
                    <div className="cf-field">
                      <label htmlFor="wl-preference">Bedroom preference</label>
                      <select id="wl-preference" className={preference ? undefined : 'is-empty'} value={preference} onChange={(e) => setPreference(e.target.value)}>
                        <option value="">Choose one</option>
                        {UNITS.map((unit) => (
                          <option key={unit}>{unit}</option>
                        ))}
                      </select>
                      <i className="cf-line" />
                    </div>
                  ) : (
                    <>
                      <div className="cf-field">
                        <label htmlFor="wl-business">Business type</label>
                        <input id="wl-business" value={businessType} onChange={(e) => setBusinessType(e.target.value)} />
                        <i className="cf-line" />
                      </div>
                      <div className="cf-field">
                        <label htmlFor="wl-space">Approx. sq. ft.</label>
                        <select id="wl-space" className={preference ? undefined : 'is-empty'} value={preference} onChange={(e) => setPreference(e.target.value)}>
                          <option value="">Choose one</option>
                          {SPACES.map((space) => (
                            <option key={space}>{space}</option>
                          ))}
                        </select>
                        <i className="cf-line" />
                      </div>
                    </>
                  )}
                  <div className="cf-field">
                    <label htmlFor="wl-time">When should details be shared</label>
                    <select id="wl-time" className={timeframe ? undefined : 'is-empty'} value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
                      <option value="">Choose one</option>
                      {WINDOWS.map((window) => (
                        <option key={window}>{window}</option>
                      ))}
                    </select>
                    <i className="cf-line" />
                  </div>
                  <p className="cf-note">Saved on this device for the pre-leasing follow-up. Nothing is sent to an outside service.</p>
                </div>
              )}
              {error ? <p className="lead-error">{error}</p> : null}
              <div className="cf-nav">
                {step > 0 ? (
                  <button className="cf-btn ghost" type="button" onClick={() => { setError(''); setStep((value) => value - 1); }}>
                    Back
                  </button>
                ) : (
                  <span />
                )}
                <button className="cf-btn primary" type="submit">
                  {step < 2 ? 'Continue' : 'Join the waitlist'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
      <span className="artist-tag">Artist’s impression</span>
    </section>
  );
}
