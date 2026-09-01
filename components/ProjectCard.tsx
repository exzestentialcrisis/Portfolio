import Link from "next/link";
import type { Project } from "@/data/projects";

const eyebrow =
  "mb-3.5 text-xs font-extrabold tracking-[0.16em] text-accent uppercase";
const tag =
  "rounded-full border border-white/10 px-2.5 py-1.5 text-xs text-muted";

export function ProjectCard({
  project,
  compact = false,
  prominent = false,
}: {
  project: Project;
  compact?: boolean;
  prominent?: boolean;
}) {
  const hasProjectLabels = Boolean(
    project.statusLabel ||
      project.contributionLabel ||
      project.awardLabels?.length,
  );
  const fallbackLabel = project.projectType.replace("-", " ");

  const repositoryLink = project.links?.find(
    (link) => link.kind === "repository",
  );

  const linksDirectlyToRepository = Boolean(
    compact && project.section === "smaller" && repositoryLink,
  );

  const cardHref = linksDirectlyToRepository
    ? repositoryLink!.href
    : `/projects/${project.slug}`;

  return (
    <Link
      className={`flex ${
        prominent
          ? "min-h-[360px]"
          : compact
            ? "min-h-[280px] max-sm:min-h-0"
            : "min-h-[300px] max-md:min-h-[200px]"
      } h-full min-w-0 flex-col justify-between rounded-3xl border border-white/10 bg-panel p-6 transition duration-200 hover:-translate-y-1 hover:border-accent/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent max-sm:p-5`}
      href={cardHref}
      rel={linksDirectlyToRepository ? "noreferrer" : undefined}
      target={linksDirectlyToRepository ? "_blank" : undefined}
    >
      <article className="flex h-full flex-col">
        <div className="mb-5 flex min-h-[26px] flex-wrap gap-2">
          {project.statusLabel && (
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-extrabold tracking-[0.08em] text-accent uppercase">
              {project.statusLabel}
            </span>
          )}
          {project.contributionLabel && (
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs font-extrabold tracking-[0.08em] text-ink uppercase">
              {project.contributionLabel}
            </span>
          )}
          {project.awardLabels?.map((award) => (
            <span
              className="rounded-full border border-accent/40 bg-accent px-2.5 py-1 text-xs font-black text-[#1a0e15]"
              key={award}
            >
              {award}
            </span>
          ))}
          {project.section === "smaller" && !hasProjectLabels && (
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs font-extrabold tracking-[0.08em] text-ink uppercase">
              {fallbackLabel} project
            </span>
          )}
        </div>

        <div className="mb-4 flex items-center gap-4">
          <div
            aria-hidden="true"
            className={`grid shrink-0 place-items-center bg-linear-to-br from-accent to-[#7665ff] font-black text-[#160d15] ${
              prominent
                ? "size-24 rounded-[28px] text-2xl"
                : compact
                  ? "size-14 rounded-[17px]"
                  : "size-[76px] rounded-[22px] text-xl"
            }`}
          >
            {project.accent}
          </div>

          <div className="min-w-0 flex flex-col justify-start">
            <p className={eyebrow}>{project.category}</p>
            <h3
              className={`${
                prominent
                  ? "text-[clamp(2rem,4vw,3.4rem)]"
                  : "text-[1.7rem]"
              } break-words leading-tight font-bold max-sm:text-[1.5rem]`}
            >
              {project.title}
            </h3>
          </div>
        </div>

        <p className="text-muted">{project.summary}</p>

        <div className="mt-auto pt-4">
          <div className="my-[18px] flex flex-wrap gap-2">
            {project.tags.slice(0, compact ? 3 : 5).map((item) => (
              <span className={tag} key={item}>
                {item}
              </span>
            ))}
          </div>

          <span className="font-extrabold">
            {linksDirectlyToRepository ? "View repository" : "View project"}{" "}
            <span className="text-accent">↗</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
