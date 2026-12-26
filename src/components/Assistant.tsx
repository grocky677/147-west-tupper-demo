import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { answerQuestion } from '../assistant';
import { prompts } from '../content';

type Message = { role: 'assistant' | 'visitor'; text: string };

type AssistantProps = {
  open: boolean;
  seed: string | null;
  onClose: () => void;
};

export function Assistant({ open, seed, onClose }: AssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Ask about the residences, parking, the corner, or the ground-floor retail floor.',
    },
  ]);
  const [draft, setDraft] = useState('');
  const [follow, setFollow] = useState<string[]>([...prompts]);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const askedSeed = useRef<string | null>(null);
  const titleId = useId();

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = answerQuestion(trimmed);
    setMessages((current) => [
      ...current,
      { role: 'visitor', text: trimmed },
      { role: 'assistant', text: reply.text },
    ]);
    setFollow(reply.follow);
    setDraft('');
  };

  useEffect(() => {
    if (!open) {
      askedSeed.current = null;
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    if (seed && askedSeed.current !== seed) {
      askedSeed.current = seed;
      const reply = answerQuestion(seed);
      setMessages((current) => {
        const last = current[current.length - 1];
        const prev = current[current.length - 2];
        if (prev?.role === 'visitor' && prev.text === seed && last?.role === 'assistant') return current;
        return [
          ...current,
          { role: 'visitor', text: seed },
          { role: 'assistant', text: reply.text },
        ];
      });
      setFollow(reply.follow);
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose, seed]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(draft);
  };

  if (!open) return null;

  const chatting = messages.length > 1;

  return (
    <div className="assistant-layer">
      <button className="assistant-backdrop" type="button" aria-label="Close assistant" onClick={onClose} />
      <aside className="assistant-panel" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="assistant-head">
          <div>
            <p className="eyebrow dark">147 West Tupper</p>
            <h2 id={titleId}>How can I help?</h2>
          </div>
          <button className="assistant-close" type="button" onClick={onClose} aria-label="Close assistant">
            Close
          </button>
        </header>
        <div className="assistant-log" ref={logRef}>
          {messages.map((message, index) => (
            <p key={`${message.role}-${index}`} className={message.role === 'visitor' ? 'bubble visitor' : 'bubble'}>
              {message.text}
            </p>
          ))}
          <div className={chatting ? 'assistant-follow' : 'assistant-prompts'}>
            {follow.map((prompt) => (
              <button key={prompt} type="button" onClick={() => ask(prompt)}>
                <span>{prompt}</span>
                {!chatting ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                ) : null}
              </button>
            ))}
          </div>
        </div>
        <form className="assistant-ask" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="assistant-question">
            Ask a question
          </label>
          <input
            id="assistant-question"
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a question…"
            maxLength={280}
            autoComplete="off"
          />
          <button type="submit">Send</button>
        </form>
      </aside>
    </div>
  );
}
