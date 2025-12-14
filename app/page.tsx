import Hero from '@/components/Hero';
import { FadeIn } from '@/components/motion/FadeIn';

const features = [
  {
    title: 'Instant runs',
    body: 'Jump into a 60-second loop: dodge, combo, extract. No menus to babysit.'
  },
  {
    title: 'Build synergies',
    body: 'Stack augments that bend the rules: chain lightning, time-slow, ricochet.'
  },
  {
    title: 'Minimal UI',
    body: 'Bright, readable, and out of the way—so the neon chaos stays center stage.'
  }
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24">
      <Hero />

      <section id="features" className="mt-24">
        <FadeIn>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Designed for flow
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-300 md:text-base">
            Every interaction is tuned for speed. The UI stays crisp, the feedback stays
            snappy, and the motion stays optional.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((f, idx) => (
            <FadeIn key={f.title} delay={0.05 * idx}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-glow">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 via-fuchsia-400 to-lime-300" />
                  <h3 className="font-medium tracking-tight text-white">
                    {f.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {f.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="trailer" className="mt-24">
        <FadeIn>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Trailer tease
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-300 md:text-base">
            A quick glimpse of the vibe—neon contrast, clean HUD, and impact you can feel.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-4 md:grid-cols-5">
          <FadeIn delay={0.05} className="md:col-span-3">
            <div className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-glow">
              <div className="absolute inset-0 bg-[radial-gradient(30rem_16rem_at_20%_20%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(30rem_16rem_at_80%_60%,rgba(168,85,247,0.20),transparent_60%)]" />
              <div className="relative flex h-full items-center justify-center">
                <div className="rounded-full border border-white/15 bg-black/30 px-5 py-2 text-sm text-white/90 shadow-glow">
                  Trailer placeholder
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="md:col-span-2">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-glow">
              <h3 className="font-medium tracking-tight text-white">What you’ll see</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                <li>• Fast starts and faster restarts</li>
                <li>• Readable damage + minimal HUD</li>
                <li>• Responsive hover/tap feedback</li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="download" className="mt-24">
        <FadeIn>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-6 shadow-glow md:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-balance text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Ready to raid?
                </h2>
                <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-300 md:text-base">
                  Grab the demo build and start slicing neon waves. Motion respects your
                  system settings.
                </p>
              </div>

              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 shadow-glow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none"
              >
                Download
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
