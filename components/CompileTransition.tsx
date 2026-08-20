"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import type { Project } from "@/data/projects";

export const EDITOR_HOLD_MS = 600;
export const BUILD_TYPING_MS = 2_400;
export const BUILD_HOLD_MS = 900;
export const TRANSITION_MS = 1_000;

type ShowcasePhase = "waiting" | "building" | "transitioning" | "showcase";

function BuildCommand({ command }: { command: string }) {
  return (
    <div className="flex h-full items-center justify-center bg-canvas/55 px-5 text-center backdrop-blur-[2px]">
      <div>
        <p className="font-mono text-xs tracking-[.16em] text-muted uppercase">Source → compiled output</p>
        <p className="my-4 font-mono text-[clamp(2.5rem,7vw,6rem)] font-bold text-accent">
          <span>{command}</span><span className="cursor-blink" aria-hidden="true">_</span>
        </p>
        <p className="text-muted">Compiling workspace into products…</p>
      </div>
    </div>
  );
}

export function CompileTransition({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasReachedShowcase, setHasReachedShowcase] = useState(false);
  const reduceMotion = useReducedMotion();
  const reduceMotionAtStart = useRef(reduceMotion);
  const [phase, setPhase] = useState<ShowcasePhase>("waiting");
  const [command, setCommand] = useState("");

  useEffect(() => {
    if (hasReachedShowcase) return;

    function detectSectionCrossing() {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      if (window.scrollY >= sectionTop - 2) setHasReachedShowcase(true);
    }

    detectSectionCrossing();
    window.addEventListener("scroll", detectSectionCrossing, { passive: true });
    return () => window.removeEventListener("scroll", detectSectionCrossing);
  }, [hasReachedShowcase]);

  useLayoutEffect(() => {
    if (!hasReachedShowcase) return;

    const shouldReduceMotion = reduceMotionAtStart.current;

    const timers: number[] = [];
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousScrollBehavior = root.style.scrollBehavior;
    let scrollLocked = false;

    function lockScroll() {
      if (shouldReduceMotion) return;
      const section = sectionRef.current;
      if (section) {
        const sectionTop = window.scrollY + section.getBoundingClientRect().top;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, Math.round(sectionTop));
      }
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      root.style.scrollBehavior = previousScrollBehavior;
      scrollLocked = true;
    }

    function unlockScroll() {
      if (!scrollLocked) return;
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      scrollLocked = false;
    }

    lockScroll();

    const buildTimer = window.setTimeout(() => {
      if (shouldReduceMotion) {
        setCommand("build();");
        setPhase("transitioning");
        return;
      }

      setPhase("building");
      const text = "build();";
      text.split("").forEach((_, index) => {
        timers.push(window.setTimeout(() => setCommand(text.slice(0, index + 1)), ((index + 1) * BUILD_TYPING_MS) / text.length));
      });
    }, EDITOR_HOLD_MS);
    timers.push(buildTimer);

    const transitionTimer = window.setTimeout(
      () => setPhase("transitioning"),
      EDITOR_HOLD_MS + (shouldReduceMotion ? 0 : BUILD_TYPING_MS + BUILD_HOLD_MS),
    );
    const showcaseTimer = window.setTimeout(
      () => {
        setPhase("showcase");
        unlockScroll();
      },
      EDITOR_HOLD_MS + (shouldReduceMotion ? 0 : BUILD_TYPING_MS + BUILD_HOLD_MS) + TRANSITION_MS,
    );
    timers.push(transitionTimer, showcaseTimer);

    return () => {
      timers.forEach(window.clearTimeout);
      unlockScroll();
    };
  }, [hasReachedShowcase]);

  const isTransitioning = phase === "transitioning" || phase === "showcase";
  const transitionSeconds = reduceMotion ? 0.2 : TRANSITION_MS / 1000;

  return (
    <section
      aria-label="Software Projects"
      className="relative h-screen snap-start overflow-hidden bg-canvas"
      id="software"
      ref={sectionRef}
    >
      <div className="relative h-full overflow-hidden">
        <motion.div
          animate={{ opacity: isTransitioning ? 0 : 1 }}
          aria-hidden={isTransitioning}
          className="pointer-events-none absolute inset-0 z-10"
          transition={{ duration: transitionSeconds, ease: "easeInOut" }}
        >
          <BuildCommand command={command} />
        </motion.div>

        <motion.div
          animate={{ opacity: isTransitioning ? 1 : 0 }}
          aria-hidden={!isTransitioning}
          className="absolute inset-0 z-20"
          style={{ pointerEvents: isTransitioning ? "auto" : "none" }}
          transition={{ duration: transitionSeconds, ease: "easeInOut" }}
        >
          <ProjectShowcase autoplayEnabled={phase === "showcase"} projects={projects} />
        </motion.div>
      </div>
    </section>
  );
}
