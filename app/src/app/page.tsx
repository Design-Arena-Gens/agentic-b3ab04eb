import type { ReactNode } from "react";

type Section = {
  id: string;
  label: string;
  title: string;
  intro: string;
  note?: string;
  sample: ReactNode;
};

function ScaleDemo() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-zinc-950 via-[#0f0f10] to-[#171314] p-12 text-zinc-100 shadow-[0_40px_80px_-60px_rgba(15,15,15,0.95)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_55%)]" />
      <div className="relative space-y-8">
        <p className="font-code text-xs uppercase tracking-[0.4em] text-zinc-500">
          Scale as volume
        </p>
        <div className="space-y-4">
          <p className="font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.85] text-white/95">
            Resonance
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
            <span className="font-display text-[clamp(1.7rem,4vw,3.4rem)] uppercase tracking-[0.35em] text-white/50">
              whisper
            </span>
            <span className="font-display text-[clamp(4rem,11vw,11rem)] leading-[0.75] uppercase text-white">
              SHOUT
            </span>
          </div>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-white/70">
          Scale is a dramaturg. It asks the reader to lean in or stand back,
          staging contrast so the same word can feel like a secret or a
          proclamation.
        </p>
      </div>
    </div>
  );
}

function WeightDemo() {
  const weights = [
    { label: "Hairline", className: "font-extralight text-zinc-600" },
    { label: "Book", className: "font-light text-zinc-700" },
    { label: "Medium", className: "font-medium text-zinc-800" },
    { label: "Semibold", className: "font-semibold text-zinc-900" },
    { label: "Black", className: "font-black text-zinc-950" },
  ];

  return (
    <div className="rounded-3xl border border-black/5 bg-white/80 p-10 shadow-[0_28px_70px_-50px_rgba(17,17,17,0.65)] backdrop-blur">
      <p className="font-code text-xs uppercase tracking-[0.3em] text-zinc-500">
        Weight is tone
      </p>
      <div className="mt-8 grid gap-5">
        {weights.map((weight) => (
          <div
            key={weight.label}
            className="flex flex-col gap-1 rounded-2xl border border-zinc-200/60 bg-white/80 px-6 py-4"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-zinc-400">
              {weight.label}
            </span>
            <p
              className={`font-display text-3xl leading-tight tracking-tight transition-colors duration-500 ${weight.className}`}
            >
              Weight changes gravity in a sentence.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RhythmDemo() {
  return (
    <div className="grid gap-10 rounded-3xl border border-black/5 bg-[#f6f1ea]/90 p-12 shadow-[0_28px_60px_-40px_rgba(16,16,16,0.7)] backdrop-blur">
      <div>
        <p className="font-code text-xs uppercase tracking-[0.3em] text-zinc-500">
          Rhythm is pacing
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-[minmax(0,32ch),1px,minmax(0,32ch)] md:items-start">
        <div className="space-y-4">
          <p className="font-display text-3xl leading-[1.15] text-zinc-800">
            Measure, like a metronome, gives prose a pulse the eye can dance
            with.
          </p>
          <p className="text-[1.05rem] leading-[1.8] tracking-[0.01em] text-zinc-700">
            Line length determines cadence. At thirty to forty characters, the
            eye is brisk, conversational. Expand to seventy-five and the reader
            glides—almost meditative. Rhythm lives in these invisible margins.
          </p>
        </div>
        <div className="hidden h-full w-px bg-gradient-to-b from-zinc-300/40 via-zinc-400/60 to-zinc-300/40 md:block" />
        <div className="space-y-6 text-[1.05rem] leading-[1.9] tracking-[0.02em] text-zinc-600">
          <p className="max-w-[34ch]">
            To score rhythm digitally, we orchestrate measure, paragraph
            spacing, and the quiet return of consistent indentation. The reader
            senses order even when they cannot name it.
          </p>
          <div className="grid w-full grid-cols-6 gap-1">
            {Array.from({ length: 6 }).map((_, index) => (
              <span
                key={index}
                className="h-1 rounded-full bg-gradient-to-r from-zinc-400/70 to-zinc-700/40"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackingLeadingDemo() {
  return (
    <div className="grid gap-6 rounded-3xl border border-black/5 bg-white/85 p-10 shadow-[0_36px_80px_-55px_rgba(18,18,18,0.7)] backdrop-blur md:grid-cols-2">
      <div className="space-y-6 rounded-2xl border border-zinc-200/60 bg-white/90 px-8 py-8">
        <p className="font-code text-xs uppercase tracking-[0.26em] text-zinc-500">
          Tracking: air between letters
        </p>
        <p className="font-display text-3xl uppercase tracking-[0.32em] text-zinc-700">
          Held breath
        </p>
        <p className="text-base leading-[1.9] tracking-[0.04em] text-zinc-600">
          Deliberate tracking lets sans-serif shimmer. Spread the letters and
          words become constellations—a slow invitation to read with care.
        </p>
      </div>
      <div className="space-y-6 rounded-2xl border border-zinc-200/60 bg-[#111111] px-8 py-8 text-zinc-100">
        <p className="font-code text-xs uppercase tracking-[0.26em] text-white/40">
          Leading: space between lines
        </p>
        <p className="font-display text-3xl leading-tight tracking-[-0.01em] text-white/90">
          Close harmony
        </p>
        <p className="text-base leading-[1.45] tracking-[-0.005em] text-white/70">
          Tight leading builds urgency. Too tight and the lines collide—too
          loose and the idea dissipates. A measured 140% feels like heartbeat:
          energetic without losing clarity.
        </p>
      </div>
    </div>
  );
}

function VoiceDemo() {
  return (
    <div className="rounded-3xl border border-black/5 bg-gradient-to-br from-white via-[#fbf7f2] to-[#f4ede3] p-12 shadow-[0_32px_70px_-55px_rgba(20,20,20,0.6)]">
      <p className="font-code text-xs uppercase tracking-[0.3em] text-zinc-500">
        Typeface is voice
      </p>
      <div className="mt-8 space-y-8">
        <p className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-tight tracking-tight text-zinc-900">
          Every typeface is an accent the reader hears.
        </p>
        <div className="space-y-4">
          <p className="font-body text-lg leading-relaxed text-zinc-600">
            Pairing is conversational. A lyrical serif can carry the melodic
            line while a grounded grotesk responds with clarity. Their duet
            keeps the reader oriented while preserving surprise.
          </p>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <span className="font-display text-3xl tracking-[0.08em] text-zinc-800">
              A measured whisper.
            </span>
            <span className="font-body text-[1.05rem] uppercase tracking-[0.4em] text-zinc-500">
              precise counterpoint
            </span>
            <span className="font-code text-sm text-zinc-500">
              {`{voice === intention}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SilenceDemo() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-[#121212] p-12 text-white shadow-[0_40px_90px_-70px_rgba(8,8,8,0.9)]">
      <div className="absolute inset-8 rounded-[40px] border border-white/10" />
      <div className="relative flex min-h-[18rem] flex-col items-center justify-center gap-8 text-center">
        <p className="font-code text-xs uppercase tracking-[0.4em] text-white/40">
          Negative space is silence
        </p>
        <p className="font-display text-[clamp(2.8rem,8vw,5.2rem)] uppercase tracking-embrace text-white/70">
          a held breath
        </p>
        <p className="max-w-md text-sm leading-relaxed text-white/55">
          Silence frames sound. The pause, the margin, the deliberate absence—it
          lets each word land with reverence.
        </p>
      </div>
    </div>
  );
}

const sections: Section[] = [
  {
    id: "scale",
    label: "Scale",
    title: "Scale sets the first note.",
    intro:
      "Enlarge a word and you sculpt mood: magnitudes signal intimacy or spectacle long before the sentence unfolds.",
    note: "Calibrate scale for emotion, not novelty.",
    sample: <ScaleDemo />,
  },
  {
    id: "weight",
    label: "Weight",
    title: "Weight is the gravitational pull of language.",
    intro:
      "Weights modulate pressure. Lighter text floats, heavy text anchors. A paragraph becomes a landscape of peaks and rests.",
    note: "Use contrast sparingly; trust the reader to feel the shift.",
    sample: <WeightDemo />,
  },
  {
    id: "rhythm",
    label: "Rhythm / Line Length",
    title: "Rhythm choreographs how the eye travels.",
    intro:
      "Line length, paragraph spacing, and tempo form a score. The reader follows that music unconsciously.",
    note: "Let the measure breathe; restless eyes abandon the dance.",
    sample: <RhythmDemo />,
  },
  {
    id: "tracking-leading",
    label: "Tracking / Leading",
    title: "Micro-spacing adjusts the oxygen of a layout.",
    intro:
      "Tracking invites stillness or pace inside the word. Leading preserves clarity between lines, like quiet between beats.",
    note: "Balance both and your text inhales and exhales on cue.",
    sample: <TrackingLeadingDemo />,
  },
  {
    id: "voice",
    label: "Typeface / Voice",
    title: "Typeface choices are casting decisions.",
    intro:
      "A typeface carries history. Combine them and you direct dialogue—mentor and apprentice, solo and chorus.",
    note: "Let pairing align with narrative, not trend.",
    sample: <VoiceDemo />,
  },
  {
    id: "silence",
    label: "Negative Space / Silence",
    title: "Absence steadies the message.",
    intro:
      "Generous margins, patient pacing, and intentional gaps carve room for reflection. Silence is also a sentence.",
    note: "Whitespace is not empty; it is compositional time.",
    sample: <SilenceDemo />,
  },
];

export default function Home() {
  return (
    <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(231,224,215,0.55),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(198,191,181,0.5),transparent_55%),var(--background)] text-zinc-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-20 sm:px-10 lg:px-16">
        <header className="relative flex min-h-[90vh] flex-col justify-center gap-12 py-20">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.6),transparent_60%)]" />
          <p className="font-code text-xs uppercase tracking-embrace text-zinc-500">
            A visual essay in six movements
          </p>
          <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] text-zinc-900">
            The Art and Craft of Expressive Typography
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-600">
            Typography is choreography for the eye. This essay treats each
            typographic decision as an act of storytelling—every section teaching
            through demonstration, every gesture measured and calm.
          </p>
          <div className="grid gap-4 text-sm uppercase tracking-[0.35em] text-zinc-400 sm:grid-cols-3">
            <span>Observe</span>
            <span>Interpret</span>
            <span>Compose</span>
          </div>
        </header>

        <div className="flex flex-col gap-28">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="relative grid gap-10 lg:grid-cols-[10rem,minmax(0,1fr)]"
            >
              <aside className="space-y-3 text-xs uppercase tracking-[0.4em] text-zinc-500">
                <span>{section.label}</span>
                <div className="hidden h-16 w-px bg-gradient-to-b from-zinc-400/60 to-transparent lg:block" />
              </aside>
              <article className="space-y-8">
                <div className="space-y-4">
                  <h2 className="font-display text-[clamp(2.5rem,5vw,3.8rem)] leading-tight text-zinc-900">
                    {section.title}
                  </h2>
                  <p className="max-w-2xl text-lg leading-relaxed text-zinc-600">
                    {section.intro}
                  </p>
                </div>
                <div className="animate-[hush_0.8s_ease-out] [animation-fill-mode:both]">
                  {section.sample}
                </div>
                {section.note && (
                  <p className="text-sm uppercase tracking-[0.32em] text-zinc-500">
                    {section.note}
                  </p>
                )}
              </article>
            </section>
          ))}
        </div>

        <footer className="flex flex-col gap-6 border-t border-black/10 py-16">
          <p className="font-display text-3xl leading-tight text-zinc-900">
            Expressive typography is patient craft.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600">
            Measure twice, set once. Listen to the rhythm, feel the cadence, and
            let silence share the stage. Typography remains our most generous
            collaborator when we give it room to breathe.
          </p>
        </footer>
      </main>
    </div>
  );
}
