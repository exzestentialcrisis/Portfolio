import Link from "next/link";
import { DeviceFrame } from "@/components/DeviceFrame";
import type { Project } from "@/data/projects";

export function ProjectShowcaseSlide({ project, index, total }: { project: Project; index: number; total: number }) {
  if (!project.showcase) return null;
  const visuals = project.showcase.visuals;
  const browserVisuals = visuals.filter((visual) => visual.device === "browser" || visual.device === "laptop");
  const hasMultipleBrowsers = browserVisuals.length > 1;
  const mobileVisualCount = visuals.length - Math.max(0, browserVisuals.length - 1);
  const firstBrowserIndex = visuals.findIndex((visual) => visual.device === "browser" || visual.device === "laptop");
  const actionCount = 1 + Math.min(project.links?.slice(0, 2).length ?? 0, 2);
  const mobileActionGrid = actionCount === 1 ? "max-[480px]:grid-cols-1" : actionCount === 2 ? "max-[480px]:grid-cols-2" : "max-[480px]:grid-cols-3";
  return (
    <article className="relative flex h-screen w-full shrink-0 items-center overflow-hidden px-[max(24px,6vw)] pt-28 pb-20 max-lg:h-auto max-lg:min-h-[100svh] max-lg:overflow-visible max-lg:px-5 max-lg:pt-32 max-lg:pb-28 max-[768px]:grid max-[768px]:min-h-[100dvh] max-[768px]:items-stretch max-[768px]:pb-[calc(7rem+env(safe-area-inset-bottom))]">
      <span className="pointer-events-none absolute top-[11%] right-[2%] whitespace-nowrap text-[clamp(3.5rem,10vw,10rem)] leading-none font-black tracking-[-0.07em] text-white/[0.025] uppercase max-lg:inset-x-0 max-lg:overflow-hidden" aria-hidden="true">{project.showcase.backgroundLabel}</span>
      <div className="relative z-10 grid min-w-0 w-full grid-cols-[minmax(300px,0.8fr)_minmax(480px,1.2fr)] items-center gap-[clamp(30px,6vw,100px)] max-lg:grid-cols-1 max-lg:gap-10 max-[768px]:grid-rows-[auto_minmax(260px,1fr)]">
        <div className="min-w-0 max-w-[560px]">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-black tracking-[0.14em] uppercase"><span className="text-accent">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span><span className="h-px w-10 bg-white/20" /><span className="text-muted">{project.category}</span></div>
          <h3 className="m-0 break-words text-[clamp(3rem,6vw,6.8rem)] leading-[0.88] font-bold tracking-[-0.065em] max-sm:text-[2.4rem] max-sm:leading-[0.94] max-sm:tracking-[-0.05em]">{project.title}</h3>
          <p className="mt-5 text-[clamp(1.25rem,2vw,2rem)] leading-tight font-semibold tracking-[-0.03em] max-sm:text-lg">{project.showcase.headline}</p>
          <p className="max-w-[530px] leading-relaxed text-muted">{project.showcase.description}</p>
          <div className="my-6 flex flex-wrap gap-2"><span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-black tracking-[0.08em] text-accent uppercase">{project.statusLabel}</span>{project.tags.slice(0, 4).map((tag) => <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted" key={tag}>{tag}</span>)}</div>
          <div className={`flex flex-wrap gap-3 max-sm:[&>*]:justify-center max-[480px]:grid max-[480px]:flex-nowrap max-[480px]:gap-2 ${mobileActionGrid}`}><Link className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 py-3 font-extrabold text-canvas transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent max-sm:flex-1 max-[480px]:min-h-10 max-[480px]:w-full max-[480px]:min-w-0 max-[480px]:flex-none max-[480px]:justify-center max-[480px]:px-3 max-[480px]:py-2 max-[480px]:text-center max-[480px]:text-sm max-[480px]:leading-tight" href={`/projects/${project.slug}`}>View project <span className="ml-2" aria-hidden="true">↗</span></Link>{project.links?.slice(0, 2).map((link) => <a className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 py-3 font-bold hover:border-accent max-sm:flex-1 max-[480px]:min-h-10 max-[480px]:w-full max-[480px]:min-w-0 max-[480px]:flex-none max-[480px]:justify-center max-[480px]:px-3 max-[480px]:py-2 max-[480px]:text-center max-[480px]:text-sm max-[480px]:leading-tight" href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.kind === "repository" ? "GitHub" : link.label} ↗</a>)}</div>
        </div>
        <div className={`flex min-h-[460px] min-w-0 items-center justify-center gap-4 max-lg:min-h-0 max-lg:flex-wrap max-lg:items-end max-[768px]:h-auto max-[768px]:min-h-[260px] max-[768px]:self-stretch max-[768px]:flex-nowrap max-[768px]:items-center max-sm:gap-2 ${hasMultipleBrowsers ? "max-[768px]:flex-col" : "max-[768px]:flex-row"}`} aria-label={`${project.title} interface previews`}>
          {visuals.map((visual, visualIndex) => {
            const isBrowserVisual = visual.device === "browser" || visual.device === "laptop";
            const hideExtraBrowserOnMobile = hasMultipleBrowsers && isBrowserVisual && visualIndex !== firstBrowserIndex;

            return (
              <div className={hideExtraBrowserOnMobile ? "contents max-[768px]:hidden" : "contents"} key={visual.placeholder}>
                <DeviceFrame {...visual} compactMobile compactMobileMultiple={mobileVisualCount > 1} priority={index === 0 && visualIndex === 0} />
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
