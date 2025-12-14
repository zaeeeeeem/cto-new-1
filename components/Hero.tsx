'use client';

import { motion, useReducedMotion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

const item = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(10px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  function scrollToFeatures() {
    const el = document.getElementById('features');
    if (!el) return;

    el.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  return (
    <section className="relative pt-16 md:pt-20">
      <motion.div
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-14 shadow-glow md:px-12 md:py-20"
        initial={shouldReduceMotion ? false : 'hidden'}
        animate={shouldReduceMotion ? undefined : 'visible'}
        variants={container}
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35rem_18rem_at_20%_20%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(40rem_18rem_at_80%_35%,rgba(168,85,247,0.18),transparent_60%),radial-gradient(30rem_16rem_at_55%_80%,rgba(34,197,94,0.14),transparent_60%)]" />

        <motion.div variants={item} className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-sky-400 via-fuchsia-400 to-lime-300" />
          <p className="text-xs font-medium tracking-wide text-zinc-200/90">
            Playable demo • Season 0
          </p>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 text-balance text-5xl font-semibold tracking-tight text-white md:text-7xl"
        >
          <span className="bg-gradient-to-r from-sky-300 via-fuchsia-300 to-lime-200 bg-clip-text text-transparent">
            NEON RAID
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 md:text-lg"
        >
          A colorful minimalist arcade roguelite—tight controls, crisp feedback, and
          motion that respects your system settings.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <motion.button
            type="button"
            onClick={scrollToFeatures}
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 shadow-glow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            Explore features
          </motion.button>

          <motion.a
            href="#trailer"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-white shadow-glow hover:border-white/30 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none"
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    y: -1,
                    borderColor: 'rgba(255,255,255,0.28)',
                    backgroundColor: 'rgba(255,255,255,0.06)'
                  }
            }
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          >
            Watch trailer
          </motion.a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center gap-3 text-xs text-zinc-300/80"
        >
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1">
            60 FPS UI
          </span>
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1">
            Gamepad-ready
          </span>
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1">
            No bloat
          </span>
        </motion.div>

        <div className="mt-14 flex items-center justify-center">
          <motion.button
            type="button"
            aria-label="Scroll down"
            onClick={scrollToFeatures}
            className="group inline-flex flex-col items-center gap-2 text-zinc-300/70 hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none"
            whileHover={shouldReduceMotion ? undefined : { color: 'rgba(255,255,255,0.9)' }}
          >
            <motion.span
              className="inline-flex h-9 w-6 items-start justify-center rounded-full border border-white/15 bg-white/[0.02] p-1"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, 6, 0]
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 1.3,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }
              }
            >
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-b from-white/90 to-white/30" />
            </motion.span>
            <span className="text-[11px] tracking-wide">Scroll</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
