"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type WheelEvent,
} from "react";
import type { ProjectMediaItem } from "@/data/projects";

function MissingMedia({ item }: { item: ProjectMediaItem }) {
  return (
    <div className="grid size-full place-items-center border border-dashed border-white/15 bg-[linear-gradient(145deg,rgba(255,141,199,.08),transparent_48%)] p-8 text-center">
      <div>
        <span className="mb-3 block font-mono text-[10px] font-bold tracking-[0.2em] text-accent uppercase">
          {item.type === "video" ? "Demo video needed" : "Screenshot needed"}
        </span>

        <p className="m-0 text-sm text-muted">{item.alt}</p>

        {item.placeholder && (
          <span className="mt-3 block break-all font-mono text-[10px] text-white/35">
            {item.placeholder}
          </span>
        )}
      </div>
    </div>
  );
}

function ProjectMediaCard({ item }: { item: ProjectMediaItem }) {
  const portrait =
    item.orientation === "portrait" || item.device === "phone";

  const square =
    item.orientation === "square" || item.device === "watch";

  const wide =
    item.type === "video" || (!portrait && !square);

  const width = wide
    ? "w-[min(75vw,900px)] max-md:w-[90vw]"
    : square
      ? "w-[min(42vw,380px)] max-md:w-[76vw]"
      : "w-[clamp(280px,30vw,360px)] max-md:w-[78vw]";

  const deviceFrame =
    item.device === "phone"
      ? "rounded-[32px] border-[6px] border-[#292932]"
      : item.device === "tablet"
        ? "rounded-[24px] border-[7px] border-[#292932]"
        : item.device === "watch"
          ? "rounded-[32px] border-[6px] border-[#34343d]"
          : "rounded-2xl border border-white/12";

  return (
    <article
      className={`media-rail-card shrink-0 snap-start ${width}`}
    >
      <div
        className={`relative h-[500px] max-[768px]:h-[min(380px,62svh)] max-sm:h-[min(330px,58svh)] overflow-hidden bg-[#101016] shadow-2xl shadow-black/40 ${deviceFrame}`}
      >
        {item.type === "video" && item.src ? (
          <video
            className="size-full bg-black object-contain"
            controls
            playsInline
            poster={item.poster}
            preload="metadata"
          >
            <source src={item.src} type="video/mp4" />

            Your browser does not support embedded video.

            {item.externalUrl && (
              <a href={item.externalUrl}>
                Open the demo instead.
              </a>
            )}
          </video>
        ) : item.type === "image" && item.src ? (
          <Image
            alt={item.alt}
            className="object-contain"
            fill
            sizes={
              wide
                ? "(max-width: 768px) 90vw, 900px"
                : "(max-width: 768px) 78vw, 360px"
            }
            src={item.src}
          />
        ) : (
          <MissingMedia item={item} />
        )}
      </div>

      {(item.title || item.caption || item.externalUrl) && (
        <div className="pt-5">
          {item.title && (
            <h3 className="m-0 text-[clamp(1.25rem,2vw,1.65rem)] tracking-[-0.03em]">
              {item.title}
            </h3>
          )}

          {item.caption && (
            <p className="mt-2 mb-0 max-w-[65ch] text-sm leading-relaxed text-muted">
              {item.caption}
            </p>
          )}

          {item.externalUrl && (
            <a
              className="action-secondary mt-4"
              href={item.externalUrl}
              rel="noreferrer"
              target="_blank"
            >
              Open demo ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function ProjectMediaShowcase({
  items,
  projectTitle,
}: {
  items: ProjectMediaItem[];
  projectTitle: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const railId = useId();

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateControls = useCallback(() => {
    const rail = railRef.current;

    if (!rail) return;

    setAtStart(rail.scrollLeft <= 2);

    setAtEnd(
      rail.scrollLeft + rail.clientWidth >=
        rail.scrollWidth - 2,
    );
  }, []);

  useEffect(() => {
    const rail = railRef.current;

    if (!rail) return;

    updateControls();

    const observer = new ResizeObserver(updateControls);

    observer.observe(rail);

    rail.addEventListener("scroll", updateControls, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateControls);
    };
  }, [updateControls]);

  function scrollByItem(direction: -1 | 1) {
    const rail = railRef.current;

    if (!rail) return;

    const cards = Array.from(
      rail.querySelectorAll<HTMLElement>(
        ".media-rail-card",
      ),
    );

    const current = rail.scrollLeft;

    const target =
      direction > 0
        ? cards.find(
            (card) => card.offsetLeft > current + 8,
          )
        : cards
            .toReversed()
            .find(
              (card) =>
                card.offsetLeft < current - 8,
            );

    target?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  }

  function handleWheel(
    event: WheelEvent<HTMLDivElement>,
  ) {
    const rail = railRef.current;

    if (
      !rail ||
      window.matchMedia("(pointer: coarse)").matches ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY)
    ) {
      return;
    }

    const canMove =
      event.deltaY > 0 ? !atEnd : !atStart;

    if (!canMove) return;

    event.preventDefault();

    rail.scrollLeft += event.deltaY;
  }

  return (
    <section
      className="border-y border-white/10 bg-[#09090d] pt-16 pb-8 max-md:pt-12 max-md:pb-6"
      aria-labelledby={`${railId}-heading`}
    >
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <div className="mb-10 flex items-end justify-between gap-6 max-md:mb-8">
          <div>
            <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
              Product walkthrough
            </p>

            <h2
              className="m-0 text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] font-bold tracking-[-0.055em]"
              id={`${railId}-heading`}
            >
              See it in action.
            </h2>
          </div>

          <div
            className="flex gap-2 max-md:hidden"
            aria-controls={railId}
          >
            <button
              className="grid size-11 place-items-center rounded-full border border-white/15 text-lg transition-colors hover:border-accent disabled:cursor-default disabled:opacity-30"
              disabled={atStart}
              onClick={() => scrollByItem(-1)}
              type="button"
              aria-label={`Show previous ${projectTitle} media`}
            >
              ←
            </button>

            <button
              className="grid size-11 place-items-center rounded-full border border-white/15 text-lg transition-colors hover:border-accent disabled:cursor-default disabled:opacity-30"
              disabled={atEnd}
              onClick={() => scrollByItem(1)}
              type="button"
              aria-label={`Show next ${projectTitle} media`}
            >
              →
            </button>
          </div>
        </div>

        <div
          className="media-rail flex touch-pan-x items-start snap-x snap-proximity gap-6 overflow-x-auto pb-2 max-md:gap-4"
          id={railId}
          onWheel={handleWheel}
          ref={railRef}
          tabIndex={0}
          aria-label={`${projectTitle} media gallery`}
        >
          {items.map((item, index) => (
            <ProjectMediaCard
              item={item}
              key={`${item.src ?? item.placeholder ?? item.externalUrl}-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
