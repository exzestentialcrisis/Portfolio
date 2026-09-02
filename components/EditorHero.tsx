"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ProfilePortrait } from "@/components/ProfilePortrait";

const groups = [
  [
    "Software",
    [
      ["Alera", "/projects/alera"],
      ["Bohol Vintage Cars", "/projects/bohol-vintage-cars"],
      ["Minnano", "/projects/minnano"],
      ["FlashBack", "/projects/flashback"],
      ["UniDoc", "/projects/unidoc"],
    ],
  ],
  [
    "Research",
    [
      ["RAiDIOLOGY", "#raidiology"],
      ["PulsePal", "#pulsepal"],
      ["Finley", "#finley"],
    ],
  ],
  ["Design", [["Figma Work", "#design"]]],
  [
    "Small Projects",
    [
      ["Hulam Basa", "#hulam-basa"],
      ["FlashWordle", "#flashwordle"],
      ["Budget Tracker Java", "#budget-tracker"],
    ],
  ],
] as const;

const focusValue = '"Building software that solves real-world problems."';

function MobileFocusTyping({ reduceMotion }: { reduceMotion: boolean }) {
  const [visibleCharacters, setVisibleCharacters] = useState(
    reduceMotion ? focusValue.length : 0,
  );

  useEffect(() => {
    let interval: number | undefined;
    const delay = window.setTimeout(() => {
      if (reduceMotion) {
        setVisibleCharacters(focusValue.length);
        return;
      }

      setVisibleCharacters(0);
      interval = window.setInterval(() => {
        setVisibleCharacters((current) => {
          if (current >= focusValue.length) {
            if (interval !== undefined) window.clearInterval(interval);
            return current;
          }
          return current + 1;
        });
      }, 2_200 / focusValue.length);
    }, reduceMotion ? 0 : 700);

    return () => {
      window.clearTimeout(delay);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, [reduceMotion]);

  return (
    <span className="hidden whitespace-normal break-words text-[#ffd2e9] max-[768px]:inline">
      {focusValue.slice(0, visibleCharacters)}
    </span>
  );
}

export function EditorTabs() {
  const tabs = [
    ["portfolio.tsx", "#top"],
    ["projects.ts", "#software"],
    ["about.md", "#about"],
    ["contact.ts", "#contact"],
  ] as const;
  return (
    <div
      className="flex min-w-0 overflow-x-auto border-b border-white/10 bg-[#121219] font-mono text-xs"
      role="tablist"
      aria-label="Portfolio files"
    >
      {tabs.map(([tab, href], index) => (
        <a
          className={`shrink-0 border-r border-white/10 px-5 py-3 ${index === 0 ? "border-t-2 border-t-accent bg-[#181820] text-ink" : "text-muted hover:text-ink"}`}
          href={href}
          role="tab"
          aria-selected={index === 0}
          key={tab}
        >
          {tab}
        </a>
      ))}
    </div>
  );
}

export function ExplorerSidebar() {
  return (
    <nav
      className="overflow-y-auto border-r border-white/10 bg-[#101016] p-4 font-mono text-xs max-md:hidden"
      aria-label="Project explorer"
    >
      <p className="mb-5 font-bold tracking-[.14em] text-muted uppercase">
        Explorer · aki
      </p>
      {groups.map(([label, items]) => (
        <div className="mb-5" key={label}>
          <p className="mb-2 text-[10px] font-bold tracking-[.12em] text-ink uppercase">
            ⌄ {label}
          </p>
          <ul className="m-0 space-y-1 border-l border-white/10 pl-3">
            {items.map(([name, href]) => (
              <li key={name}>
                <a
                  className="block rounded px-2 py-1.5 text-muted hover:bg-white/5 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  href={href}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function EditorHero() {
  const reduceMotion = useReducedMotion();
  return (
    <section
      className="relative flex min-h-[100svh] snap-start items-start px-5 pt-20 pb-8 max-[768px]:px-3 max-[768px]:pt-20"
      id="top"
      aria-labelledby="intro-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,141,199,.11),transparent_30%),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:auto,52px_52px,52px_52px]" />
      <motion.div
        className="relative mx-auto w-full max-w-[1380px] overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d12] shadow-2xl shadow-black/60"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.65 }}
      >
        <div
          className="flex h-10 items-center gap-2 border-b border-white/10 bg-[#191920] px-4"
          aria-hidden="true"
        >
          <span className="size-2.5 rounded-full bg-accent/80" />
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-[10px] text-muted">
            AKI / PORTFOLIO
          </span>
        </div>
        <EditorTabs />
        <div className="grid min-h-[min(700px,calc(100svh-150px))] grid-cols-[230px_1fr] max-md:grid-cols-1">
          <ExplorerSidebar />
          <div className="grid grid-cols-[1fr_270px] gap-8 overflow-hidden p-[clamp(24px,5vw,68px)] max-lg:grid-cols-1 max-sm:p-4">
            <div className="min-w-0 font-mono text-[clamp(.82rem,1.35vw,1.05rem)] leading-[1.85] max-sm:text-xs max-sm:leading-[1.9] [&>p]:break-words">
              <p className="text-muted">
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">01</span>
                <span className="text-[#c9a8ff]">const</span>{" "}
                <span className="text-accent">akina</span> = &#123;
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">02</span>
                &nbsp;&nbsp;name:{" "}
                <span className="text-[#ffd2e9]">
                  &quot;Akina Rexzel Ann Alegre&quot;
                </span>
                ,
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">03</span>
                &nbsp;&nbsp;role:{" "}
                <span className="text-[#ffd2e9]">
                  &quot;Full-Stack Developer&quot;
                </span>
                ,
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">04</span>
                &nbsp;&nbsp;education:{" "}
                <span className="text-[#ffd2e9]">
                  &quot;BS Information Technology Student&quot;
                </span>
                ,
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">05</span>
                &nbsp;&nbsp;focus:{" "}
                <span className="max-[768px]:hidden">
                  <span className={`text-[#ffd2e9] ${reduceMotion ? "" : "typing-line"}`}>
                    {focusValue}
                  </span>
                </span>
                <MobileFocusTyping reduceMotion={Boolean(reduceMotion)} />
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">06</span>
                &nbsp;&nbsp;interests: [
                <span className="text-[#ffd2e9]">
                  &quot;Healthcare Technology&quot;
                </span>
                , <span className="text-[#ffd2e9]">&quot;Education&quot;</span>,
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">07</span>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <span className="text-[#ffd2e9]">
                  &quot;System Design&quot;
                </span>
                , <span className="text-[#ffd2e9]">&quot;UI/UX&quot;</span>],
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">08</span>
                &nbsp;&nbsp;currentProject:{" "}
                <span className="text-[#ffd2e9]">&quot;Alera&quot;</span>
              </p>
              <p>
                <span className="mr-5 select-none text-white/20 max-sm:mr-2">09</span>
                &#125;;
                <span
                  className="ml-1 inline-block h-5 w-2 translate-y-1 bg-accent motion-safe:animate-pulse"
                  aria-hidden="true"
                />
              </p>
              <p className="mt-10 max-w-2xl font-sans text-base leading-relaxed text-muted">
                I design and develop thoughtful digital products around real
                needs in healthcare, education, and everyday life, connecting
                research, system thinking, code, and interface design.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 font-sans text-sm font-bold max-sm:[&>*]:w-full max-sm:[&>*]:justify-center">
                <Link className="action-primary" href="#software">
                  View projects{" "}
                  <span className="font-mono text-xs">· npm run portfolio</span>
                </Link>
                <a className="action-secondary" href="/resume/akina-alegre-resume.pdf"
                    rel="noreferrer">
                  View résumé
                </a>
                <a
                  className="action-secondary"
                  href="https://github.com/exzestential-crisis"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a className="action-secondary" href="#contact">
                  Contact
                </a>
              </div>
            </div>
            <aside
              className="h-fit self-start rounded-xl border border-white/10 bg-[#15151d] p-3 max-lg:hidden"
              aria-label="About preview"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-muted">
                <span>about.md · preview</span>
                <span>●</span>
              </div>
              <ProfilePortrait className="aspect-[4/5] w-full rounded-lg" />
              <p className="mb-1 mt-4 text-lg font-bold">Akina “Aki” Alegre</p>
              <p className="m-0 text-sm leading-relaxed text-muted">
                Developer, designer, and student turning meaningful problems
                into buildable systems.
              </p>
            </aside>
          </div>
        </div>
        <div className="flex h-7 items-center justify-between bg-accent px-4 font-mono text-[10px] font-bold text-[#1b0d15]">
          <span>main* · TypeScript</span>
          <span>UTF-8 &nbsp; Ln 09, Col 3</span>
        </div>
      </motion.div>
    </section>
  );
}
