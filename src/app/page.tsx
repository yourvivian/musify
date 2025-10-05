"use client";

import { useState } from "react";
import type { CreativeBlueprint } from "@/types/creative";

const presetMoods = [
  "Neo-soul haze",
  "Cyber lullaby",
  "Glitch romance",
  "Sunset rave",
  "Liminal dream",
] as const;

const presetInstruments = [
  "Modular synths + analog tape",
  "Fingerstyle guitar + granular vocals",
  "808 sub-bass + orchestral swells",
] as const;

const presetNarratives = [
  "Concert visuals that morph with audience biometrics",
  "Immersive installation inside a digital forest",
  "Interactive livestream for night cyclists",
] as const;

type FormState = {
  coreIdea: string;
  mood: string;
  energy: number;
  instrumentation: string;
  narrative: string;
  audience: string;
};

const defaultForm: FormState = {
  coreIdea: "An AI collaborator that remixes my vocals into future soul textures",
  mood: "Ethereal but grounded",
  energy: 68,
  instrumentation: "Warm Rhodes, side-chained pads, vocal chops, evolving percussion",
  narrative: "A twilight rooftop performance where skyline lights sync with the beat",
  audience: "Early adopters who love cross-genre blends",
};

export default function Home() {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creative, setCreative] = useState<CreativeBlueprint | null>(null);

  const disabled = loading || !form.coreIdea.trim();

  const handleChange = (field: keyof FormState) => (value: string | number) => {
    setForm((current) => ({
      ...current,
      [field]: field === "energy" ? Number(value) : String(value),
    }));
  };

  const handleSuggestion = (field: keyof FormState, value: string) => {
    setForm((current) => {
      if (field === "energy") {
        return current;
      }

      const existing = current[field] as string;
      return {
        ...current,
        [field]: existing ? `${existing} | ${value}` : value,
      };
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (disabled) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setCreative(null);
        throw new Error(data.error ?? "Something glitched while composing.");
      }

      setCreative(data.creative as CreativeBlueprint);
    } catch (fetchError) {
      const message =
        fetchError instanceof Error
          ? fetchError.message
          : "We hit static. Try again with a new idea.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(defaultForm);
    setCreative(null);
    setError(null);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_52%),_radial-gradient(circle_at_bottom,_rgba(139,92,246,0.18),_transparent_55%)]" />
      <div className="pointer-events-none absolute -left-[25%] top-24 h-[28rem] w-[28rem] rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-[20%] bottom-24 h-[24rem] w-[24rem] rounded-full bg-violet-600/20 blur-3xl" />

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <header className="mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Live AI Co-Creator
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
            Compose <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">immersive music stories</span> in seconds.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Musify pairs your ideas with Gemini to sketch sonic blueprints, bespoke playlists, and stage visuals. Bring a vibe, leave with a creative deck ready to pitch, produce, or perform.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_40px_80px_-50px_rgba(56,189,248,0.45)] backdrop-blur-xl sm:p-8">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Concept Seed
                </legend>
                <textarea
                  className="min-h-[140px] w-full resize-none rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-slate-100 shadow-inner outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-400/40"
                  placeholder="Tell Musify what you want to create..."
                  value={form.coreIdea}
                  onChange={(event) => handleChange("coreIdea")(event.target.value)}
                />
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Mood Palette
                </legend>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-slate-100 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-400/40"
                  placeholder="e.g. nostalgic neon melancholy"
                  value={form.mood}
                  onChange={(event) => handleChange("mood")(event.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                  {presetMoods.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSuggestion("mood", item)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:border-sky-300/50 hover:bg-sky-400/10"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Energy Curve
                </legend>
                <div className="flex items-center gap-3">
                  <input
                    className="h-2 w-full appearance-none rounded-full bg-white/10 accent-sky-400"
                    type="range"
                    min={0}
                    max={100}
                    value={form.energy}
                    onChange={(event) => handleChange("energy")(Number(event.target.value))}
                  />
                  <span className="w-12 text-right text-sm font-semibold text-slate-200">
                    {form.energy}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Low numbers lean toward ambient introspection, higher numbers tilt into kinetic, high-impact worlds.
                </p>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Sonic Ingredients
                </legend>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-slate-100 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-400/40"
                  placeholder="List instruments, production tricks, or samples"
                  value={form.instrumentation}
                  onChange={(event) => handleChange("instrumentation")(event.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                  {presetInstruments.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSuggestion("instrumentation", item)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:border-sky-300/50 hover:bg-sky-400/10"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Visual / Narrative Hooks
                </legend>
                <textarea
                  className="min-h-[110px] w-full resize-none rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-slate-100 shadow-inner outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-400/40"
                  placeholder="Stage design, story arcs, audience experience..."
                  value={form.narrative}
                  onChange={(event) => handleChange("narrative")(event.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                  {presetNarratives.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSuggestion("narrative", item)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:border-sky-300/50 hover:bg-sky-400/10"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Audience / Venue
                </legend>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-slate-100 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-400/40"
                  placeholder="Who is this experience designed for?"
                  value={form.audience}
                  onChange={(event) => handleChange("audience")(event.target.value)}
                />
              </fieldset>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  type="submit"
                  disabled={disabled}
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-sky-300/60 bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition focus:outline-none focus:ring-2 focus:ring-sky-300/80 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition group-hover:opacity-100" />
                  {loading ? "Composing" : "Conjure Blueprint"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-rose-300/60 hover:bg-rose-300/10"
                >
                  Reset
                </button>
                <span className="text-xs text-slate-400">
                  Gemini crafts everything in-place; keep refreshing ideas until it sings.
                </span>
              </div>

              <div aria-live="polite" className="min-h-6 text-sm text-rose-300">
                {error}
              </div>
            </form>
          </section>

          <section className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-lg font-semibold text-slate-100">Creative Blueprint</h2>
              <p className="mt-2 text-sm text-slate-400">
                Submit a concept to unlock a title, logline, vibe palette, playlist inspiration, lyric sketch, staging cues, and next-step experiments.
              </p>

              {!creative && !loading && (
                <div className="mt-8 space-y-4 rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
                  <p>Need a spark?</p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>Pair an acoustic instrument with reactive visuals driven by sensor data.</li>
                    <li>Describe a future venue—metaverse rooftop, underwater dome, satellite studio.</li>
                    <li>Ask for crowd participation moments, merch ideas, or narrative arcs.</li>
                  </ul>
                </div>
              )}

              {loading && (
                <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4 text-sm text-slate-300">
                  <span className="h-3 w-3 animate-ping rounded-full bg-sky-300" />
                  Sculpting your universe…
                </div>
              )}

              {creative && !loading && (
                <article className="mt-8 space-y-8">
                  <header className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Project</p>
                    <h3 className="text-2xl font-semibold text-slate-100">{creative.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-300">{creative.logline}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {creative.vibeTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </header>

                  <section className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                      Playlist Seeds
                    </h4>
                    <div className="space-y-4">
                      {creative.playlist.map((entry, index) => (
                        <div
                          key={`${entry.track}-${index}`}
                          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                        >
                          <p className="text-sm font-semibold text-slate-100">
                            {entry.track}
                            <span className="text-slate-400"> — {entry.artist}</span>
                          </p>
                          <p className="mt-1 text-xs text-slate-300">{entry.why}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                      Lyric Sketch
                    </h4>
                    <pre className="whitespace-pre-wrap rounded-2xl border border-white/5 bg-white/5 px-4 py-4 text-sm leading-relaxed text-slate-100">
                      {creative.lyricSketch}
                    </pre>
                  </section>

                  <section className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                      Sonic Blueprint
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                      {creative.sonicBlueprint}
                    </p>
                  </section>

                  <section className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                      <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                        Stage Visuals
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-200">
                        {creative.stageVisuals.map((visual, index) => (
                          <li key={`${visual}-${index}`} className="flex gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                            <span>{visual}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                      <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                        Next Experiments
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-200">
                        {creative.nextIdeas.map((idea, index) => (
                          <li key={`${idea}-${index}`} className="flex gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                            <span>{idea}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </article>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
