import { useState, type FormEvent } from 'react';
import { prompts } from '../content';

type HeroDockProps = {
  onAsk: (question?: string) => void;
};

const sets = [
  [...prompts],
  [
    'Where is the building?',
    'When can I move in?',
    'Who designed the Trinity Place facade?',
    'How do I join the waitlist?',
  ],
] as const;

export function HeroDock({ onAsk }: HeroDockProps) {
  const [setIndex, setSetIndex] = useState(0);
  const [draft, setDraft] = useState('');
  const shown = sets[setIndex];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    setDraft('');
    onAsk(question);
  };

  return (
    <aside className="hero-dock" aria-label="147 West Tupper assistant">
      <div className="dock-bar">
        <span className="dock-brand">147 West Tupper</span>
        <button
          className="dock-icon"
          type="button"
          aria-label="Show different questions"
          onClick={() => setSetIndex((value) => (value + 1) % sets.length)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h2c5.5 0 8 12 13 12h3m-3.5-3.5L21 18l-3.5 3.5M3 18h2c2 0 3.4-1.6 4.9-3.6m4.2-5.2C15.3 7.4 16.5 6 18 6h3m-3.5-3.5L21 6l-3.5 3.5" />
          </svg>
        </button>
        <button className="dock-icon" type="button" aria-label="Open conversation" onClick={() => onAsk()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
          </svg>
        </button>
      </div>
      <h2>How can I help?</h2>
      <div className="dock-prompts">
        {shown.map((prompt) => (
          <button key={prompt} type="button" onClick={() => onAsk(prompt)}>
            <span>{prompt}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </button>
        ))}
      </div>
      <form className="dock-ask" onSubmit={submit}>
        <label className="sr-only" htmlFor="dock-question">
          Ask a question
        </label>
        <input
          id="dock-question"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Type a question…"
          maxLength={280}
          autoComplete="off"
        />
        <button type="submit" aria-label="Send question">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </aside>
  );
}
