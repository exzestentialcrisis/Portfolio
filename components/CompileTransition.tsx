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
      const mobileNavOffset = window.matchMedia("(max-width: 768px)").matches ? 96 : 2;
      if (window.scrollY >= sectionTop - mobileNavOffset) setHasReachedShowcase(true);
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
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyLeft = body.style.left;
    const previousBodyRight = body.style.right;
    const previousBodyWidth = body.style.width;
    let scrollLocked = false;
    let lockedScrollY = 0;
    let snapFrame: number | null = null;

    function preventTouchScroll(event: TouchEvent) {
      event.preventDefault();
    }

    function lockScroll() {
      if (shouldReduceMotion || scrollLocked) return;
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = Math.round(
        window.scrollY + section.getBoundingClientRect().top,
      );

      lockedScrollY = sectionTop;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, sectionTop);
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";

      if (window.matchMedia("(max-width: 1023px)").matches) {
        body.style.position = "fixed";
        body.style.top = `-${lockedScrollY}px`;
        body.style.left = "0";
        body.style.right = "0";
        body.style.width = "100%";
        document.addEventListener("touchmove", preventTouchScroll, { passive: false });
      }

      scrollLocked = true;
      snapFrame = window.requestAnimationFrame(() => {
        window.scrollTo(0, sectionTop);
        snapFrame = null;
      });
    }

    function unlockScroll() {
      if (!scrollLocked) return;
      if (snapFrame !== null) {
        window.cancelAnimationFrame(snapFrame);
        snapFrame = null;
      }
      document.removeEventListener("touchmove", preventTouchScroll);
      root.style.scrollBehavior = "auto";
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.left = previousBodyLeft;
      body.style.right = previousBodyRight;
      body.style.width = previousBodyWidth;
      window.scrollTo(0, lockedScrollY);
      root.style.scrollBehavior = previousScrollBehavior;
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
      className="relative h-screen snap-start overflow-hidden bg-canvas max-lg:h-auto max-lg:min-h-[100svh] max-lg:overflow-visible"
      id="software"
      ref={sectionRef}
    >
      <div className="relative h-full overflow-hidden max-lg:h-auto max-lg:min-h-[100svh] max-lg:overflow-visible">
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
          className="absolute inset-0 z-20 max-lg:relative max-lg:inset-auto"
          style={{ pointerEvents: isTransitioning ? "auto" : "none" }}
          transition={{ duration: transitionSeconds, ease: "easeInOut" }}
        >
          <ProjectShowcase autoplayEnabled={phase === "showcase"} projects={projects} />
        </motion.div>
      </div>
    </section>
  );
}
