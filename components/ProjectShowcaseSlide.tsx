import Link from "next/link";
import { DeviceFrame } from "@/components/DeviceFrame";
import type { Project } from "@/data/projects";

export function ProjectShowcaseSlide({ project, index, total }: { project: Project; index: number; total: number }) {
  if (!project.showcase) return null;
  return (
    <article className="relative flex h-screen w-full shrink-0 items-center overflow-hidden px-[max(24px,6vw)] pt-28 pb-20 max-lg:h-auto max-lg:min-h-[92svh] max-lg:px-5 max-lg:py-16">
      <span className="pointer-events-none absolute top-[11%] right-[2%] whitespace-nowrap text-[clamp(3.5rem,10vw,10rem)] leading-none font-black tracking-[-0.07em] text-white/[0.025] uppercase" aria-hidden="true">{project.showcase.backgroundLabel}</span>
      <div className="relative z-10 grid w-full grid-cols-[minmax(300px,0.8fr)_minmax(480px,1.2fr)] items-center gap-[clamp(30px,6vw,100px)] max-lg:grid-cols-1 max-lg:gap-10">
        <div className="max-w-[560px]">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-black tracking-[0.14em] uppercase"><span className="text-accent">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span><span className="h-px w-10 bg-white/20" /><span className="text-muted">{project.category}</span></div>
          <h3 className="m-0 text-[clamp(3rem,6vw,6.8rem)] leading-[0.88] font-bold tracking-[-0.065em]">{project.title}</h3>
          <p className="mt-5 text-[clamp(1.25rem,2vw,2rem)] leading-tight font-semibold tracking-[-0.03em]">{project.showcase.headline}</p>
          <p className="max-w-[530px] leading-relaxed text-muted">{project.showcase.description}</p>
          <div className="my-6 flex flex-wrap gap-2"><span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-black tracking-[0.08em] text-accent uppercase">{project.statusLabel}</span>{project.tags.slice(0, 4).map((tag) => <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted" key={tag}>{tag}</span>)}</div>
          <div className="flex flex-wrap gap-3"><Link className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 py-3 font-extrabold text-canvas transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href={`/projects/${project.slug}`}>View project <span className="ml-2" aria-hidden="true">↗</span></Link>{project.links?.slice(0, 2).map((link) => <a className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 py-3 font-bold hover:border-accent" href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.kind === "repository" ? "GitHub" : link.label} ↗</a>)}</div>
        </div>
        <div className="flex min-h-[460px] items-center justify-center gap-4 max-lg:min-h-0 max-lg:items-end" aria-label={`${project.title} interface previews`}>
          {project.showcase.visuals.map((visual, visualIndex) => <DeviceFrame {...visual} key={visual.placeholder} priority={index === 0 && visualIndex === 0} />)}
        </div>
      </div>
    </article>
  );
}
