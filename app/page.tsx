export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted-foreground">
          Next.js 15 • React 19 • Tailwind CSS 4
        </p>

        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          A colorful, minimalist starter for motion and 3D.
        </h1>

        <p className="max-w-2xl text-pretty text-lg text-muted-foreground">
          Tailwind utilities are ready, and Framer Motion + React Three Fiber dependencies are installed.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-gradient-to-br from-primary/15 via-accent/10 to-secondary/15 p-5">
          <h2 className="text-sm font-medium">Motion</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Use <span className="font-mono text-foreground">framer-motion</span> for micro-interactions.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-gradient-to-br from-secondary/15 via-success/10 to-warning/15 p-5">
          <h2 className="text-sm font-medium">3D</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Build scenes with <span className="font-mono text-foreground">@react-three/fiber</span>.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-gradient-to-br from-warning/10 via-accent/10 to-primary/10 p-5">
          <h2 className="text-sm font-medium">Design tokens</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Theme colors and fonts are exposed via CSS variables.
          </p>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <a
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm shadow-primary/20 transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noreferrer"
        >
          Next Docs
        </a>
        <a
          className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="https://tailwindcss.com/docs"
          target="_blank"
          rel="noreferrer"
        >
          Tailwind Docs
        </a>
        <a
          className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="https://docs.pmnd.rs/react-three-fiber/getting-started/introduction"
          target="_blank"
          rel="noreferrer"
        >
          React Three Fiber Docs
        </a>
      </section>
    </main>
  );
}
