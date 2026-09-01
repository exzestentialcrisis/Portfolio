import Image from "next/image";
import Link from "next/link";
import { DeviceFrame } from "@/components/DeviceFrame";
import { ProjectMediaShowcase } from "@/components/ProjectMediaShowcase";
import { TechnologyIcon } from "@/components/TechnologyIcon";
import type {
  Project,
  ProjectMediaItem,
  ProjectScreenshot,
} from "@/data/projects";

const shell = "mx-auto w-[min(1180px,calc(100%-40px))]";
const eyebrow =
  "mb-4 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase";
const sectionTitle =
  "text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.055em]";
const largeSectionSpacing = "py-24 max-md:py-16";
const pill =
  "rounded-full border border-white/12 bg-white/[0.025] px-3 py-2 text-xs text-muted";

type NarrativeSection = NonNullable<
  NonNullable<Project["caseStudy"]>["sections"]
>[number];

function ProjectLink({
  link,
  primary = false,
}: {
  link: NonNullable<Project["links"]>[number];
  primary?: boolean;
}) {
  return (
    <a
      className={primary ? "action-primary" : "action-secondary"}
      href={link.href}
      rel="noreferrer"
      target="_blank"
    >
      {link.kind === "repository" ? "View repository" : link.label}
      <span className="ml-2" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

function SectionIntro({
  index,
  label,
  title,
  copy,
}: {
  index: string;
  label: string;
  title: string;
  copy?: string;
}) {
  return (
    <header className="grid grid-cols-[130px_1fr] gap-8 max-md:grid-cols-1 max-md:gap-2 max-sm:min-w-0">
      <p className={`${eyebrow} pt-2`}>
        {index} / {label}
      </p>
      <div>
        <h2 className={`${sectionTitle} m-0 max-w-[940px]`}>{title}</h2>
        {copy && (
          <p className="mt-6 max-w-[72ch] text-lg leading-relaxed text-muted max-sm:text-base">
            {copy}
          </p>
        )}
      </div>
    </header>
  );
}

function MissingVisual({ path, label }: { path?: string; label: string }) {
  return (
    <div className="grid size-full place-items-center border border-dashed border-white/15 bg-[linear-gradient(145deg,rgba(255,141,199,.07),transparent_48%)] p-8 text-center">
      <div>
        <span className="mb-3 block font-mono text-[10px] font-bold tracking-[0.2em] text-accent uppercase">
          Visual asset needed
        </span>
        <p className="m-0 text-sm text-muted">{label}</p>
        {path && (
          <span className="mt-3 block break-all font-mono text-[10px] text-white/35">
            {path}
          </span>
        )}
      </div>
    </div>
  );
}

function ScreenshotFrame({
  screenshot,
  priority = false,
}: {
  screenshot: ProjectScreenshot;
  priority?: boolean;
}) {
  const isMobile = screenshot.type === "mobile";
  return (
    <figure className={isMobile ? "mx-auto w-full max-w-[360px]" : "w-full"}>
      <div
        className={`relative overflow-hidden border border-white/12 bg-[#101016] shadow-2xl shadow-black/40 ${isMobile ? "aspect-[9/19] rounded-[38px] border-[7px] border-[#292932]" : "aspect-video rounded-2xl"}`}
      >
        {screenshot.src ? (
          <Image
            alt={screenshot.alt}
            className="object-cover"
            fill
            priority={priority}
            sizes={
              isMobile
                ? "(max-width: 640px) calc(100vw - 40px), 360px"
                : "(max-width: 1220px) calc(100vw - 40px), 1180px"
            }
            src={screenshot.src}
          />
        ) : (
          <MissingVisual label={screenshot.placeholder} />
        )}
      </div>
      <figcaption className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        {screenshot.caption}
      </figcaption>
    </figure>
  );
}

function HeroVisual({ project }: { project: Project }) {
  if (project.showcase?.visuals.length) {
    return (
      <div className="relative flex min-h-[520px] min-w-0 items-center justify-center gap-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#101016] p-[clamp(24px,5vw,72px)] max-md:min-h-0 max-md:flex-wrap max-sm:flex-row max-sm:gap-2 max-sm:p-4">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,141,199,.13),transparent_34%),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px]" />
        {project.showcase.visuals.map((visual, index) => (
          <DeviceFrame
            {...visual}
            key={`${visual.placeholder}-${index}`}
            priority={index === 0}
          />
        ))}
      </div>
    );
  }

  if (project.screenshots?.[0]) {
    return <ScreenshotFrame priority screenshot={project.screenshots[0]} />;
  }

  return (
    <div className="aspect-[16/8] overflow-hidden rounded-[28px] border border-white/10 bg-[#101016]">
      <MissingVisual
        label={`${project.title} hero image has not been added yet.`}
      />
    </div>
  );
}

function EditorialBlock({
  section,
  tone = "dark",
}: {
  section: NarrativeSection;
  tone?: "dark" | "accent";
}) {
  return (
    <article
      className={
        tone === "accent"
          ? "rounded-[28px] bg-accent p-[clamp(28px,5vw,56px)] text-[#1a0e15] max-sm:p-5"
          : "rounded-[28px] border border-white/10 bg-panel p-[clamp(28px,5vw,56px)] max-sm:p-5"
      }
    >
      <p
        className={`font-mono text-[11px] font-bold tracking-[0.2em] uppercase ${tone === "accent" ? "text-[#1a0e15]/60" : "text-accent"}`}
      >
        {section.label}
      </p>
      <h2 className="my-5 max-w-[950px] break-words text-[clamp(1.75rem,3vw,3rem)] leading-[1.02] font-bold tracking-[-0.05em] max-sm:text-[1.55rem]">
        {section.title}
      </h2>
      {section.body && (
        <p
          className={`max-w-[70ch] text-lg leading-relaxed ${tone === "accent" ? "text-[#1a0e15]/75" : "text-muted"}`}
        >
          {section.body}
        </p>
      )}
      {section.items && (
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-current/10 md:grid-cols-2">
          {section.items.map((item) => (
            <li
              className={`list-none p-5 ${tone === "accent" ? "bg-[#1a0e15]/[.06]" : "bg-white/[.025]"}`}
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function findSection(sections: NarrativeSection[], labels: string[]) {
  return sections.find((section) =>
    labels.some((label) => section.label.toLowerCase().includes(label)),
  );
}

function getProjectMedia(project: Project): ProjectMediaItem[] {
  if (project.media?.length) return project.media;

  const demos: ProjectMediaItem[] = (project.demos ?? []).map((demo) => ({
    type: "video",
    src: demo.videoSrc,
    externalUrl: demo.liveUrl,
    alt: `${demo.title} demo`,
    title: demo.title,
    caption: demo.description,
    orientation: "landscape",
    device: "none",
  }));
  const screenshots: ProjectMediaItem[] = (project.screenshots ?? []).map(
    (screenshot) => ({
      type: "image",
      src: screenshot.src,
      placeholder: screenshot.placeholder,
      alt: screenshot.alt,
      caption: screenshot.caption,
      orientation: screenshot.type === "mobile" ? "portrait" : "landscape",
      device: screenshot.type === "mobile" ? "phone" : "browser",
    }),
  );

  return [...demos, ...screenshots];
}

export function ProjectCaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const narrative = project.caseStudy?.sections ?? [];
  const media = getProjectMedia(project);
  const challenges = project.caseStudy?.challenges ?? [];
  const problem = findSection(narrative, ["problem"]);
  const solution = findSection(narrative, ["solution", "innovation concept"]);
  const technologySection = findSection(narrative, ["technology stack"]);
  const statusSection = findSection(narrative, ["project status"]);
  const reserved = new Set(
    [problem, solution, technologySection, statusSection].filter(Boolean),
  );
  const unassignedSections = narrative.filter((item) => !reserved.has(item));
  const journeySections = unassignedSections.filter((item) =>
    ["development", "evolution", "research", "pitch", "contribution"].some(
      (label) => item.label.toLowerCase().includes(label),
    ),
  );
  const experienceSections = unassignedSections.filter(
    (item) => !journeySections.includes(item),
  );
  const primaryLink =
    project.links?.find((link) => link.kind === "live-demo") ??
    project.links?.find((link) => link.kind === "repository");
  const secondaryLinks =
    project.links?.filter((link) => link !== primaryLink) ?? [];
  const hasContext = Boolean(!problem && project.caseStudy?.overview);
  const hasExperience = experienceSections.length > 0;
  const hasArchitecture = Boolean(project.caseStudy?.architecture);
  const hasTechnology = project.tags.length > 0 || Boolean(technologySection);
  const hasJourney =
    Boolean(project.evolution?.length) || journeySections.length > 0;
  const hasChallenges = challenges.length > 0;
  const hasProgress = Boolean(
    project.statusLabel ||
      statusSection ||
      project.implementedFeatures ||
      project.comingSoonFeatures,
  );
  const projectTypeLabel = project.projectType.replaceAll("-", " ");
  const heroLabel = project.showcase?.backgroundLabel ?? project.title;

  let sectionNumber = 0;
  const nextSectionIndex = () =>
    String(++sectionNumber).padStart(2, "0");
  const contextIndex = hasContext ? nextSectionIndex() : null;
  const experienceIndex = hasExperience ? nextSectionIndex() : null;
  const architectureIndex = hasArchitecture ? nextSectionIndex() : null;
  const technologyIndex = hasTechnology ? nextSectionIndex() : null;
  const journeyIndex = hasJourney ? nextSectionIndex() : null;
  const challengesIndex = hasChallenges ? nextSectionIndex() : null;
  const progressIndex = hasProgress ? nextSectionIndex() : null;
  const continueIndex = nextSectionIndex();

  return (
    <main className="overflow-hidden bg-canvas">
      <nav
        className={`${shell} flex items-center justify-between py-6 text-sm`}
        aria-label="Project navigation"
      >
        <Link
          className="font-bold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          href="/"
        >
          ← Portfolio
        </Link>
        <span className="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
          Project
        </span>
      </nav>

      <header
        className={`${shell} relative pb-14 pt-[clamp(48px,7vw,96px)] max-md:pb-10`}
      >
        <span
          className="pointer-events-none absolute top-5 right-0 max-w-full truncate text-[clamp(5rem,17vw,14rem)] leading-none font-black tracking-[-0.09em] text-white/[0.025] uppercase"
          aria-hidden="true"
        >
          {heroLabel}
        </span>
        <div className="relative z-10 max-w-[980px]">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className={eyebrow}>{project.category}</span>
            <span className="h-px w-10 bg-white/15" aria-hidden="true" />
            <span className="mb-4 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              {projectTypeLabel}
            </span>
          </div>
          <h1 className="m-0 break-words text-[clamp(3.25rem,7vw,6.5rem)] leading-[0.86] font-bold tracking-[-0.075em] max-sm:text-[2.65rem] max-sm:leading-[.92] max-sm:tracking-[-.055em]">
            {project.title}
          </h1>
          <p className="mt-8 max-w-[850px] text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.035em] max-sm:text-xl">
            {project.showcase?.headline ?? project.summary}
          </p>
          <p className="mt-6 max-w-[720px] text-lg leading-relaxed text-muted max-sm:text-base">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.statusLabel && (
              <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-2 text-xs font-black tracking-[0.08em] text-accent uppercase">
                {project.statusLabel}
              </span>
            )}
            {project.contributionLabel && (
              <span className={pill}>{project.contributionLabel}</span>
            )}
            {project.tags.map((item) => (
              <span className={pill} key={item}>
                {item}
              </span>
            ))}
          </div>

          {Boolean(project.awardLabels?.length) && (
            <div
              className="mt-8 flex flex-wrap gap-2"
              aria-label="Awards and recognition"
            >
              {project.awardLabels?.map((award) => (
                <span
                  className="rounded-full bg-accent px-4 py-2 text-xs font-black text-[#1a0e15]"
                  key={award}
                >
                  {award}
                </span>
              ))}
            </div>
          )}

          {Boolean(project.links?.length) && (
            <div className="mt-9 flex flex-wrap gap-3 max-sm:[&>*]:w-full max-sm:[&>*]:justify-center">
              {primaryLink && <ProjectLink link={primaryLink} primary />}
              {secondaryLinks.map((link) => (
                <ProjectLink key={link.href} link={link} />
              ))}
            </div>
          )}
        </div>
      </header>

      <section
        className={`${shell} pb-20 max-md:pb-14`}
        aria-label={`${project.title} product preview`}
      >
        <HeroVisual project={project} />
      </section>

      {media.length > 0 && (
        <ProjectMediaShowcase items={media} projectTitle={project.title} />
      )}

      {problem && (
        <section className={`${shell} ${largeSectionSpacing}`}>
          <EditorialBlock section={problem} />
          {project.caseStudy?.overview && (
            <aside className="mt-6 ml-auto max-w-[780px] border-l border-accent/40 py-2 pl-6">
              <p className={eyebrow}>Project scope</p>
              <p className="mb-0 leading-relaxed text-muted">
                {project.caseStudy.overview}
              </p>
            </aside>
          )}
        </section>
      )}

      {solution && (
        <section
          className={`border-y border-accent/20 bg-accent text-[#1a0e15] ${largeSectionSpacing}`}
        >
          <div className={shell}>
            <EditorialBlock section={solution} tone="accent" />
          </div>
        </section>
      )}

      {contextIndex && project.caseStudy?.overview && (
        <section className={`${shell} ${largeSectionSpacing}`}>
          <SectionIntro
            copy={project.caseStudy.overview}
            index={contextIndex}
            label="The context"
            title="The product, honestly framed."
          />
        </section>
      )}

      {experienceIndex && (
        <section
          className={`border-y border-white/10 bg-[#09090d] ${largeSectionSpacing}`}
        >
          <div className={shell}>
            <SectionIntro
              index={experienceIndex}
              label="Product experience"
              title="The interface in context."
            />
            {experienceSections.length > 0 && (
              <div className="mt-10 grid grid-cols-2 gap-5 max-md:grid-cols-1">
                {experienceSections.map((item) => (
                  <EditorialBlock
                    key={`${item.label}-${item.title}`}
                    section={item}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {architectureIndex && project.caseStudy?.architecture && (
        <section className={`${shell} ${largeSectionSpacing}`}>
          <SectionIntro
            index={architectureIndex}
            label="How it works"
            title="From interface to system."
          />
          <div className="mt-14 grid grid-cols-[1.2fr_.8fr] gap-6 max-md:grid-cols-1">
            <article className="rounded-[28px] border border-white/10 bg-panel p-[clamp(28px,5vw,64px)] max-sm:p-5">
              <p className={eyebrow}>Architecture</p>
              <p className="m-0 text-[clamp(1.35rem,2.5vw,2.2rem)] leading-snug tracking-[-0.025em]">
                {project.caseStudy.architecture}
              </p>
            </article>
            <aside className="rounded-[28px] border border-white/10 bg-[#101016] p-[clamp(28px,5vw,48px)] max-sm:p-5">
              <p className={eyebrow}>System vocabulary</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.length ? (
                  project.tags.map((item) => (
                    <span className={pill} key={item}>
                      {item}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-muted">
                    Technical stack details have not yet been verified.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </section>
      )}

      {technologyIndex && (
        <section
          className={`border-y border-white/10 bg-[#101016] ${largeSectionSpacing}`}
        >
          <div className={shell}>
            <SectionIntro
              copy={technologySection?.body}
              index={technologyIndex}
              label="Technology decisions"
              title="Tools chosen for the build."
            />
            {technologySection?.items ? (
              <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 max-md:grid-cols-1">
                {technologySection.items.map((item, index) => (
                  <article className="bg-panel p-7" key={item}>
                    <span className="font-mono text-xs text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mb-0 leading-relaxed text-muted">{item}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-14 flex flex-wrap gap-3">
                {project.tags.map((item, index) => (
                  <div
                    className="group min-w-[180px] flex-1 rounded-2xl border border-white/10 bg-panel p-5 max-sm:min-w-0 max-sm:basis-full"
                    key={item}
                  >
                    <span className="font-mono text-[10px] text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mb-0 flex items-center gap-2.5 text-lg font-bold">
                      <TechnologyIcon
                        iconKey={project.technologyIconKeys?.[item]}
                      />
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {journeyIndex && (
        <section className={`${shell} ${largeSectionSpacing}`}>
          <SectionIntro
            index={journeyIndex}
            label="Development journey"
            title="Built through decisions and iterations."
          />
          {Boolean(project.evolution?.length) && (
            <div className="mt-12 grid grid-cols-3 gap-5 max-lg:grid-cols-1">
              {project.evolution?.map((item) => (
                <article
                  className="flex min-h-[330px] flex-col rounded-[28px] border border-white/10 bg-panel p-7 max-sm:min-h-0 max-sm:p-5"
                  key={item.stage}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-accent">{item.stage}</span>
                    <span className={pill}>{item.status}</span>
                  </div>
                  <h3 className="mt-9 text-[clamp(1.5rem,2.5vw,1.75rem)] leading-tight tracking-[-0.04em]">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {item.tags.map((itemTag) => (
                      <span className={pill} key={itemTag}>
                        {itemTag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
          {journeySections.length > 0 && (
            <div className="mt-14 grid grid-cols-2 gap-5 max-md:grid-cols-1">
              {journeySections.map((item) => (
                <EditorialBlock
                  key={`${item.label}-${item.title}`}
                  section={item}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {challengesIndex && (
        <section
          className={`border-y border-white/10 bg-[#09090d] ${largeSectionSpacing}`}
        >
          <div className={shell}>
            <SectionIntro
              index={challengesIndex}
              label="Challenges and lessons"
              title="The difficult parts shaped the product."
            />
            <ol className="mt-14 grid grid-cols-3 gap-5 max-lg:grid-cols-1">
              {challenges.map((item, index) => (
                <li
                  className="list-none rounded-[28px] border border-white/10 bg-panel p-7 max-sm:p-5"
                  key={item}
                >
                  <span className="font-mono text-sm text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-12 text-lg leading-relaxed">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {progressIndex && (
        <section className={`${shell} ${largeSectionSpacing}`}>
          <SectionIntro
            copy={statusSection?.body}
            index={progressIndex}
            label="Current progress"
            title={project.statusLabel ?? "The project today."}
          />
          {(project.implementedFeatures || project.comingSoonFeatures) && (
            <div className="mt-14 grid grid-cols-2 gap-5 max-md:grid-cols-1">
              {project.implementedFeatures && (
                <article className="rounded-[28px] border border-accent/25 bg-accent/[0.06] p-7 max-sm:p-5">
                  <p className={eyebrow}>Implemented</p>
                  <ul className="space-y-4 pl-5 text-muted">
                    {project.implementedFeatures.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              )}
              {project.comingSoonFeatures && (
                <article className="rounded-[28px] border border-dashed border-white/20 p-7 max-sm:p-5">
                  <p className={`${eyebrow} text-muted`}>Not yet complete</p>
                  <ul className="space-y-4 pl-5 text-muted">
                    {project.comingSoonFeatures.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          )}
        </section>
      )}

      <section
        className={`border-t border-white/10 bg-[#09090d] ${largeSectionSpacing}`}
      >
        <div className={shell}>
          <p className={eyebrow}>{continueIndex} / Continue exploring</p>
          {project.relatedProject && (
            <div className="mb-6 grid grid-cols-[1fr_auto] items-end gap-8 rounded-[28px] border border-white/10 bg-panel p-7 max-md:grid-cols-1 max-sm:p-5">
              <div>
                <p className="text-sm text-accent">Connected project</p>
                <h2 className="my-3 text-3xl tracking-[-0.04em]">
                  {project.relatedProject.label}
                </h2>
                <p className="mb-0 max-w-3xl leading-relaxed text-muted">
                  {project.relatedProject.description}
                </p>
              </div>
              <Link
                className="action-secondary max-sm:justify-center"
                href={`/projects/${project.relatedProject.slug}`}
              >
                View connection →
              </Link>
            </div>
          )}
          <Link
            className="group block overflow-hidden rounded-[28px] border border-white/10 bg-panel p-[clamp(28px,7vw,80px)] transition-colors hover:border-accent/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent max-sm:p-5"
            href={`/projects/${nextProject.slug}`}
          >
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
              Next project · {nextProject.category}
            </span>
            <span className="mt-8 flex items-end justify-between gap-6 max-sm:gap-3">
              <span className="min-w-0 break-words text-[clamp(3.2rem,9vw,8rem)] leading-none font-bold tracking-[-0.07em] max-sm:text-[2.4rem] max-sm:tracking-[-.055em]">
                {nextProject.title}
              </span>
              <span
                className="text-4xl text-accent transition-transform group-hover:translate-x-2"
                aria-hidden="true"
              >
                →
              </span>
            </span>
          </Link>
          <footer className="flex justify-between gap-5 pt-8 text-xs text-muted max-sm:flex-col">
            <span>Akina “Aki” Alegre · Project</span>
            <Link className="font-bold text-ink hover:text-accent" href="/">
              Back to portfolio ↑
            </Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
