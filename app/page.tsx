'use client';

import { useEffect, useMemo, useState } from 'react';

const greetings = ['hi', 'hello', 'hey', 'howdy', 'hiya'];

const funFacts = [
  'Every greeting is a chance to build something new.',
  'The smallest hello can spark the biggest conversations.',
  'Consistency beats perfection. Start with a single hi.',
  'A friendly tone can raise response rates by 40%.',
  'Momentum loves a confident opening line.'
];

const productivityPrompts = [
  'What is one win you can celebrate today?',
  'Which task would be easiest if you started right now?',
  'How can you make your next message unforgettable?',
  'What is the bold move you have been postponing?',
  'Whose day can you brighten with a quick check-in?'
];

const accentPalette = ['#38bdf8', '#e879f9', '#f97316', '#22d3ee', '#a855f7'];

type HighlightBubble = {
  x: number;
  y: number;
  size: number;
  color: string;
  blur: number;
};

export default function HomePage() {
  const [cycleIndex, setCycleIndex] = useState(0);
  const [factIndex, setFactIndex] = useState(0);
  const [promptIndex, setPromptIndex] = useState(0);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCycleIndex((current) => (current + 1) % greetings.length);
      setClock(new Date());
    }, 4200);

    const factInterval = setInterval(() => {
      setFactIndex((current) => (current + 1) % funFacts.length);
    }, 6400);

    const promptInterval = setInterval(() => {
      setPromptIndex((current) => (current + 1) % productivityPrompts.length);
    }, 8600);

    return () => {
      clearInterval(intervalId);
      clearInterval(factInterval);
      clearInterval(promptInterval);
    };
  }, []);

  const formattedTime = useMemo(() => {
    return clock.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }, [clock]);

  const bubbleField = useMemo<HighlightBubble[]>(() => {
    const primes = [3, 5, 7, 11, 13];
    return primes.map((prime, index) => ({
      x: 12 + index * 17,
      y: 15 + ((prime * 13) % 70),
      size: 14 + (prime * 3) % 36,
      color: accentPalette[index % accentPalette.length],
      blur: 40 + ((prime * 11) % 60)
    }));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-16 sm:pt-24">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-900/60 shadow-2xl backdrop-blur">
        <BokehField bubbles={bubbleField} />
        <div className="relative z-10 flex flex-col gap-10 px-8 py-12 sm:px-14 sm:py-16">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              Live @ {formattedTime}
            </span>
            <div className="rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              ambient greeting
            </div>
          </header>

          <div className="space-y-6">
            <h1 className="text-5xl font-bold tracking-tight text-slate-50 sm:text-6xl md:text-7xl">
              <span className="text-slate-400">just</span>{' '}
              <span className="inline-flex items-center gap-3">
                <span className="transition-all duration-700 ease-out" key={cycleIndex}>
                  {greetings[cycleIndex]}
                </span>
                <span className="inline-flex h-10 items-center rounded-full border border-slate-700 bg-slate-900/80 px-4 text-base text-slate-300 sm:text-lg">
                  say it with intent
                </span>
              </span>
            </h1>
            <p className="max-w-xl text-lg text-slate-300 sm:text-xl">
              An adaptive canvas for your next hello. Keep it simple, keep it confident, and let the
              conversation unfold from a dazzling starting point.
            </p>
          </div>

          <section className="grid gap-6 sm:grid-cols-3">
            <InsightCard
              label="Signal"
              accent={accentPalette[0]}
              body={funFacts[factIndex]}
            />
            <InsightCard
              label="Prompt"
              accent={accentPalette[1]}
              body={productivityPrompts[promptIndex]}
            />
            <ActionCard />
          </section>

          <footer className="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Crafted for momentum chasers everywhere.</p>
            <div className="flex items-center gap-3">
              <a
                className="rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 transition hover:border-slate-500 hover:text-slate-200"
                href="mailto:hello@example.com"
              >
                reach out
              </a>
              <a
                className="rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 transition hover:border-slate-500 hover:text-slate-200"
                href="https://cal.com"
                target="_blank"
                rel="noreferrer"
              >
                book a hi
              </a>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}

function InsightCard({
  label,
  body,
  accent
}: {
  label: string;
  body: string;
  accent: string;
}) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-xl">
      <div className="absolute inset-0 rounded-2xl opacity-0 transition hover:opacity-100" style={{
        background: `linear-gradient(135deg, ${accent}33, transparent 70%)`
      }} />
      <div className="relative z-10 space-y-3">
        <span className="text-xs uppercase tracking-[0.5em] text-slate-400">{label}</span>
        <p className="text-sm leading-relaxed text-slate-200 sm:text-base">{body}</p>
      </div>
    </article>
  );
}

function ActionCard() {
  const [draft, setDraft] = useState('');

  return (
    <article className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-xl">
      <div className="space-y-2">
        <span className="text-xs uppercase tracking-[0.5em] text-slate-400">Practice</span>
        <h2 className="text-lg font-semibold text-slate-100">Draft your next hi</h2>
        <p className="text-sm text-slate-300">
          Type a quick greeting and press send to stash it for later inspiration.
        </p>
      </div>
      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="hi team — feeling energized about our roadmap today!"
        className="min-h-[120px] w-full rounded-2xl border border-slate-700 bg-slate-950/60 p-3 text-sm text-slate-200 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
      />
      <button
        type="button"
        onClick={() => setDraft('')}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-mint/70 bg-mint/20 px-4 py-2 text-sm font-medium text-mint transition hover:border-mint hover:bg-mint/30"
      >
        <span className="h-2 w-2 rounded-full bg-mint" />
        stash for later
      </button>
    </article>
  );
}

function BokehField({ bubbles }: { bubbles: HighlightBubble[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 select-none">
      {bubbles.map((bubble, index) => (
        <span
          key={index}
          className="absolute rounded-full opacity-60"
          style={{
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            width: `${bubble.size}vmin`,
            height: `${bubble.size}vmin`,
            background: bubble.color,
            filter: `blur(${bubble.blur}px)`
          }}
        />
      ))}
    </div>
  );
}
