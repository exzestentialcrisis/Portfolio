import Image from "next/image";
import Link from "next/link";
import { CompileTransition } from "@/components/CompileTransition";
import { ExhibitionGallery } from "@/components/ExhibitionGallery";
import { EditorHero } from "@/components/EditorHero";
import { MobileNavigation } from "@/components/MobileNavigation";
import { ProfilePortrait } from "@/components/ProfilePortrait";
import { ProjectCard } from "@/components/ProjectCard";
import { StackSection } from "@/components/StackSection";
import { designWork, projects } from "@/data/projects";

const showcaseOrder = ["alera", "bohol-vintage-cars", "minnano", "flashback", "unidoc"];
const software = showcaseOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));
const innovationOrder = ["raidiology", "pulsepal", "finley"];
const innovation = innovationOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));
const smallOrder = ["hulam-basa", "flashwordle", "budget-tracker"];
const smaller = smallOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));
const shell = "mx-auto w-[min(1120px,calc(100%-40px))]";

function AssetPlaceholder({ path, label }: { path: string; label: string }) {
  return (
    <div className="grid min-h-52 place-items-center border border-dashed border-white/15 bg-[linear-gradient(145deg,rgba(255,141,199,.08),transparent_50%)] p-6 text-center">
      <div>
        <span className="text-xs font-black tracking-[.14em] text-accent uppercase">
          {label}
        </span>
        <span className="mt-3 block break-all font-mono text-[10px] text-muted">
          {path}
        </span>
      </div>
    </div>
  );
}

function AssetImage({
  src,
  alt,
  label,
  className = "",
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`relative min-h-52 overflow-hidden bg-[#101018] ${className}`}>
      <Image
        alt={alt}
        className="object-cover"
        fill
        sizes="(max-width: 768px) 100vw, 45vw"
        src={src}
      />
      {label && (
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/65 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[.14em] text-white uppercase backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}

function DesignComingSoonCard() {
  return (
    <article className="col-span-7 grid min-h-[340px] place-items-center rounded-2xl border border-dashed border-white/15 bg-panel/50 p-8 text-center max-md:col-span-12">
      <div>
        <span className="font-mono text-[10px] font-bold tracking-[.18em] text-accent uppercase">
          Figma / work in progress
        </span>
        <h3 className="mt-4 text-3xl">Coming soon</h3>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
          Another design project will be added here when its visuals and details
          are ready.
        </p>
      </div>
    </article>
  );
}

function ProjectComingSoonCard() {
  return (
    <article className="flex min-h-[280px] h-full flex-col rounded-3xl border border-dashed border-white/15 bg-panel/50 p-6">
      <div className="mb-5 flex min-h-[26px] flex-wrap gap-2">
        <span className="w-fit rounded-full border border-white/15 px-2.5 py-1 text-xs font-extrabold tracking-[0.08em] text-muted uppercase">
          In the works
        </span>
      </div>
      <div className="mb-4 flex items-center gap-4">
        <div
          className="grid size-14 shrink-0 place-items-center rounded-[17px] border border-accent/30 bg-accent/10 font-black text-accent"
          aria-hidden="true"
        >
          ++
        </div>
        <div className="flex flex-col justify-start">
          <p className="mb-3.5 text-xs font-extrabold tracking-[0.16em] text-accent uppercase">
            Small project
          </p>
          <h3 className="text-[1.7rem] leading-tight font-bold">Coming soon</h3>
        </div>
      </div>
      <p className="text-muted">
        Another compact build will appear here once its project details are
        verified.
      </p>
    </article>
  );
}

export default function Home() {
  const radiology = innovation[0];
  return (
    <main className="snap-y snap-proximity">
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
      <nav
        className="fixed top-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-6 rounded-full border border-white/10 bg-canvas/80 px-5 py-3 text-xs font-bold shadow-xl backdrop-blur max-[768px]:hidden"
        aria-label="Primary navigation"
      >
        <a href="#top">
          AKI<span className="text-accent">.</span>
        </a>
        <a href="#software">Software</a>
        <a href="#innovation">Research</a>
        <a href="#design">Design</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <MobileNavigation />
      <EditorHero />
      <CompileTransition>
        <ExhibitionGallery projects={software} />
      </CompileTransition>

      <section
        className="innovation-grid snap-start border-b border-white/10 py-28"
        id="innovation"
        aria-labelledby="innovation-heading"
      >
        <div className={shell}>
          <header className="mb-14 ">
            <p className="eyebrow">Research / Innovation / Competitions</p>
            <h2 className="section-title" id="innovation-heading">
              Every product starts as an idea.
            </h2>
            <p className="mt-5 text-lg text-muted">
              Research turns meaningful problems into buildable systems. This
              board holds the concepts, evidence, workflows, and collaborations
              behind the code.
            </p>
          </header>
          <article
            className="mb-5 grid grid-cols-[1.08fr_.92fr] overflow-hidden rounded-3xl border border-accent/30 bg-panel max-md:grid-cols-1"
            id="raidiology"
          >
            <div className="p-[clamp(28px,5vw,64px)] max-sm:p-5">
              <div className="mb-6 flex flex-wrap gap-2">
                {radiology.awardLabels?.map((award) => (
                  <span
                    className="rounded-full bg-accent px-3 py-2 text-xs font-black text-[#190e15]"
                    key={award}
                  >
                    {award}
                  </span>
                ))}
              </div>
              <p className="eyebrow">
                Featured research board · proof of concept
              </p>
              <h3 className="text-[clamp(3rem,7vw,6rem)] leading-[.9] font-bold tracking-[-.06em] max-sm:text-[2.35rem] max-sm:tracking-[-.045em]">
                {radiology.title}
              </h3>
              <p className="text-xl leading-relaxed">{radiology.summary}</p>
              <p className="leading-relaxed text-muted">
                {radiology.caseStudy?.overview}
              </p>
              <div className="my-7 grid grid-cols-2 gap-3 text-sm max-sm:grid-cols-1">
                {[
                  "Problem",
                  "Proposed solution",
                  "Workflow",
                  "Intended impact",
                  "Pitch materials",
                  "Research",
                ].map((item) => (
                  <div className="border-l border-accent/50 pl-3" key={item}>
                    {item}
                  </div>
                ))}
              </div>
              <Link
                className="action-primary"
                href={`/projects/${radiology.slug}`}
              >
                Open research project
              </Link>
            </div>
            <div className="grid gap-3 bg-[#101018] p-5 max-sm:p-3">
              <AssetImage
                alt="RAiDIOLOGY pitch deck"
                className="min-h-[320px] max-sm:min-h-[220px]"
                label="Pitch deck / workflow"
                src="/projects/raidiology/Rai.jpg"
              />

              <AssetImage
                alt="RAiDIOLOGY AI.DEAS for Impact Champion recognition"
                className="min-h-[320px] max-sm:min-h-[220px]"
                label="Award recognition"
                src="/projects/raidiology/cropped-award.jpg"
              />
            </div>
          </article>
          <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
            <article className="research-card" id="pulsepal">
              <p className="eyebrow">Project evolution</p>
              <h3 className="text-3xl">PulsePal</h3>
              <p className="text-muted">{innovation[1].description}</p>
              <div className="my-8 flex items-center gap-3 font-mono text-xs">
                <span className="rounded border border-white/15 p-2">
                  PulsePal
                </span>
                <span className="text-accent">→ research + redesign →</span>
                <span className="rounded border border-accent/40 p-2 text-accent">
                  Alera
                </span>
              </div>
              <Link href="/projects/pulsepal">View evolution story →</Link>
            </article>
            <article className="research-card" id="finley">
              <span className="rounded-full border border-accent/40 px-3 py-1.5 text-xs font-black text-accent">
                {innovation[2].contributionLabel}
              </span>
              <h3 className="mt-7 text-3xl">Finley</h3>
              <p className="text-muted">{innovation[2].description}</p>
              <p className="mt-8 border-l border-white/15 pl-4 text-sm text-muted">
                Contribution details remain intentionally limited to the
                verified supporting-team role.
              </p>
              <Link className="mt-auto pt-8" href="/projects/finley">
                View collaboration →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section
        className={`${shell} py-28`}
        id="design"
        aria-labelledby="design-heading"
      >
        <header className="mb-12">
          <p className="eyebrow">UI/UX · Figma</p>
          <h2 className="section-title" id="design-heading">
            Interfaces before implementation.
          </h2>
          <p className="mt-5 text-muted">
            A separate design board for wireframes, systems, component
            explorations, and prototypes.
          </p>
        </header>
        <div className="grid grid-cols-12 gap-5">
          {designWork.map((item, index) => (
            <figure
              className={`${index === 0 ? "col-span-7" : "col-span-5"} overflow-hidden rounded-2xl border border-white/10 bg-panel p-3 max-md:col-span-12`}
              key={item.title}
            >
              {item.prototypeUrl ? (
                <Link
                  className="group block"
                  href={item.prototypeUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <AssetImage
                    alt={item.title}
                    className="min-h-[300px] transition duration-300 group-hover:scale-[1.01] max-sm:min-h-[210px]"
                    label={`${String(index + 1).padStart(2, "0")} · ${item.type}`}
                    src={item.image}
                  />
                </Link>
              ) : (
                <AssetImage
                  alt={item.title}
                  className="min-h-[300px] max-sm:min-h-[210px]"
                  label={`${String(index + 1).padStart(2, "0")} · ${item.type}`}
                  src={item.image}
                />
              )}

              <figcaption className="p-4">
                <h3 className="text-xl">{item.title}</h3>
                <p className="text-sm text-muted">{item.note}</p>
                {item.prototypeUrl ? (
                  <Link
                    className="font-mono text-[10px] text-accent"
                    href={item.prototypeUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open Figma prototype ↗
                  </Link>
                ) : (
                  <span className="font-mono text-[10px] text-accent">
                    Prototype link needed
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
          {designWork.length % 2 !== 0 && <DesignComingSoonCard />}
        </div>
      </section>

      <StackSection />

      <section
        className="border-y border-white/10 bg-[#101016] py-24"
        aria-labelledby="small-heading"
      >
        <div className={shell}>
          <header className="mb-10">
            <p className="eyebrow">Small Projects</p>
            <h2 className="section-title" id="small-heading">
              Compact builds, clear lessons.
            </h2>
          </header>
          <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
            {smaller.map((project) => (
              <div id={project.slug} key={project.slug}>
                <ProjectCard project={project} compact />
              </div>
            ))}
            {smaller.length % 2 !== 0 && <ProjectComingSoonCard />}
          </div>
        </div>
      </section>

<section
  className={`${shell} py-28`}
  id="about"
  aria-labelledby="about-heading"
>
  <div className="overflow-hidden rounded-3xl border border-white/10 bg-panel">
    <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 font-mono text-xs text-muted">
      <span>README.md</span>
      <span>Preview</span>
    </div>

    <div className="grid grid-cols-[280px_1fr] gap-12 p-[clamp(28px,6vw,72px)] max-md:grid-cols-1 max-sm:gap-8 max-sm:p-5">
      <ProfilePortrait className="aspect-[4/5] w-full rounded-xl max-md:mx-auto max-md:max-w-[320px]" />

      <article className="readme">
        <p className="eyebrow">About / Akina Rexzel Ann Alegre</p>

        <h2 className="section-title" id="about-heading">
          Figuring things out by building them.
        </h2>

        <p className="mt-4">
          I&apos;m Aki, an IT student and full-stack developer who likes
          figuring out how things work by building them.
        </p>

        <p>
          My work spans web and mobile development, backend systems, UI/UX, and
          increasingly, connected health technologies. I&apos;ve worked on
          everything from patient and appointment platforms to administrative
          dashboards, interactive web applications, and smartwatch-assisted
          health monitoring systems that connect wearable sensors, mobile
          devices, APIs, and databases.
        </p>

        <p>
          I enjoy projects where I can think beyond a single screen or feature
          and understand how the entire system fits together—from the interface
          someone interacts with to the data, logic, and infrastructure working
          underneath it.
        </p>

        <div className="my-2 rounded-2xl border border-accent/20 bg-accent/[0.05] p-3">
          <p className="m-0 leading-relaxed text-ink">
            I&apos;m especially drawn to problems that push me into unfamiliar
            territory. A lot of what I know came from having an idea, realizing
            I had absolutely no idea how to build half of it, and then figuring
            it out anyway.
          </p>
        </div>

        <h3>Current focus</h3>

        <p className="mt-2 text-muted">
          Full-stack applications, mobile development, backend systems,
          databases, healthcare technology, connected devices, accessible
          interfaces, and the systems connecting them.
        </p>

        <h3>Core toolkit</h3>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Next.js",
            "TypeScript",
            "Flutter",
            "PostgreSQL",
            "Figma",
            "System Design",
          ].map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </article>
    </div>
  </div>
</section>

      <section
        className="border-t border-white/10 bg-[#09090d] py-24"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className={shell}>
          <div className="rounded-2xl border border-white/10 bg-[#121219] font-mono shadow-2xl">
            <div className="border-b border-white/10 px-5 py-3 text-xs text-muted">
              terminal · contact
            </div>
            <div className="p-[clamp(25px,6vw,64px)]">
              <p className="text-accent">$ contact --open</p>
              <h2
                className="my-5 font-sans text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-[-.05em]"
                id="contact-heading"
              >
                Let’s build something useful.
              </h2>
              <div className="mt-10 grid gap-3 text-sm">
                <a
                  className="terminal-link"
                  href="mailto:akina.alegre@gmail.com"
                >
                  <span>contact --email</span>
                  <strong>Email Akina</strong>
                </a>
                <a
                  className="terminal-link"
                  href="https://github.com/exzestentialcrisis"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>open github</span>
                  <strong>GitHub</strong>
                </a>
                <span className="terminal-link opacity-65">
                  <span>open linkedin</span>
                  <strong>LinkedIn unavailable</strong>
                </span>
                  <a 
                    className="terminal-link"
                    href="/resume/akina-alegre-resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>cat resume.pdf</span>
                  <strong>View résumé</strong>
                </a>
              </div>
            </div>
          </div>
          <footer className="flex justify-between gap-5 pt-8 text-xs text-muted max-sm:flex-col">
            <span>© {new Date().getFullYear()} Akina Rexzel Ann Alegre</span>
            <span>Designed and built with care.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
