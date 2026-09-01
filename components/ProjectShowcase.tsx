"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProjectShowcaseSlide } from "@/components/ProjectShowcaseSlide";
import type { Project } from "@/data/projects";

export const AUTOPLAY_DURATION_MS = 20_000;

export function ProjectProgress({
  projects,
  activeIndex,
}: {
  projects: Project[];
  activeIndex: number;
}) {
  return (
    <div className="flex items-center gap-2" aria-label="Choose a project">
      {projects.map((project, index) => (
        <button
          aria-current={index === activeIndex ? "true" : undefined}
          aria-label={`Show ${project.title}`}
          className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${index === activeIndex ? "w-10 bg-accent" : "w-2 bg-white/25 hover:bg-white/50"}`}
          key={project.slug}
          type="button"
        />
      ))}
    </div>
  );
}

export function ProjectShowcase({
  projects,
  autoplayEnabled = true,
}: {
  projects: Project[];
  autoplayEnabled?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const reduceMotion = useReducedMotion();

  const selectProject = useCallback(
    (index: number) => {
      setActiveIndex((index + projects.length) % projects.length);
      setTimerKey((key) => key + 1);
    },
    [projects.length],
  );

  useEffect(() => {
    if (!autoplayEnabled || reduceMotion || projects.length < 2) return;
    const timer = window.setTimeout(() => {
      selectProject(activeIndex + 1);
    }, AUTOPLAY_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    autoplayEnabled,
    projects.length,
    reduceMotion,
    selectProject,
    timerKey,
  ]);

  return (
    <div
      className="relative min-h-screen border-y border-white/10 bg-[#09090d] max-lg:min-h-[100svh]"
      aria-labelledby="software-heading"
    >
      <div className="relative h-screen overflow-hidden max-lg:h-auto max-lg:min-h-[100svh] max-lg:overflow-visible">
        <header className="pointer-events-none absolute top-10 left-0 z-30 flex w-full items-end justify-between px-[max(20px,6vw)] pt-7 max-lg:top-5 max-[768px]:top-16 max-sm:px-5">
          <div>
            <p className="eyebrow">Compiled output / 04 products</p>
            <h2 className="section-title" id="software-heading">
              Software Projects
            </h2>
          </div>
        </header>

        <div className="absolute inset-0 max-lg:relative max-lg:inset-auto" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={{ opacity: 1, x: 0 }}
              className="absolute inset-0 max-lg:relative max-lg:inset-auto"
              exit={{ opacity: 0, x: reduceMotion ? 0 : -48 }}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 48 }}
              key={projects[activeIndex].slug}
              transition={{
                duration: reduceMotion ? 0 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProjectShowcaseSlide
                index={activeIndex}
                project={projects[activeIndex]}
                total={projects.length}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          aria-label="Show previous project"
          className="group absolute inset-y-0 left-0 z-20 flex w-[100px] items-center justify-start bg-gradient-to-r from-black/35 to-transparent pl-6 opacity-50 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent max-md:w-16 max-md:pl-3"
          onClick={() => selectProject(activeIndex - 1)}
          type="button"
        >
          <span
            className="grid size-11 -translate-x-2 place-items-center rounded-full border border-white/15 bg-canvas/85 text-xl opacity-0 backdrop-blur transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            ←
          </span>
        </button>
        <button
          aria-label="Show next project"
          className="group absolute inset-y-0 right-0 z-20 flex w-[100px] items-center justify-end bg-gradient-to-l from-black/35 to-transparent pr-6 opacity-50 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent max-md:w-16 max-md:pr-3"
          onClick={() => selectProject(activeIndex + 1)}
          type="button"
        >
          <span
            className="grid size-11 translate-x-2 place-items-center rounded-full border border-white/15 bg-canvas/85 text-xl opacity-0 backdrop-blur transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            →
          </span>
        </button>

        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/65 px-4 py-3 backdrop-blur max-lg:bottom-4">
          <button
            className="grid size-8 place-items-center rounded-full hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            onClick={() => selectProject(activeIndex - 1)}
            type="button"
            aria-label="Show previous project"
          >
            ←
          </button>
          <div
            className="flex items-center gap-2"
            aria-label="Project progress"
          >
            {projects.map((project, index) => (
              <button
                aria-current={index === activeIndex ? "true" : undefined}
                aria-label={`Show ${project.title}`}
                className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${index === activeIndex ? "w-10 bg-accent" : "w-2 bg-white/25 hover:bg-white/50"}`}
                key={project.slug}
                onClick={() => selectProject(index)}
                type="button"
              />
            ))}
          </div>
          <button
            className="grid size-8 place-items-center rounded-full hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            onClick={() => selectProject(activeIndex + 1)}
            type="button"
            aria-label="Show next project"
          >
            →
          </button>
        </div>

        {autoplayEnabled && !reduceMotion && (
          <motion.div
            animate={{ scaleX: 1 }}
            className="absolute bottom-0 left-0 z-30 h-1 w-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            key={timerKey}
            transition={{
              duration: AUTOPLAY_DURATION_MS / 1000,
              ease: "linear",
            }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
