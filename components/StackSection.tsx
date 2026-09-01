import type { IconType } from "react-icons";
import { FaDatabase, FaHeartPulse } from "react-icons/fa6";
import { FaJava } from "react-icons/fa";
import {
  SiBootstrap,
  SiDart,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFastapi,
  SiFedora,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSass,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbApi, TbBrain, TbDeviceWatch, TbRoute } from "react-icons/tb";
import { VscCode } from "react-icons/vsc";
import {
  stackGroups,
  type StackGroup as StackGroupData,
  type StackItem as StackItemData,
} from "@/data/stack";

const icons: Record<string, IconType> = {
  aiRules: TbBrain,
  api: TbApi,
  bootstrap: SiBootstrap,
  dart: SiDart,
  docker: SiDocker,
  drizzle: SiDrizzle,
  express: SiExpress,
  fastapi: SiFastapi,
  fedora: SiFedora,
  figma: SiFigma,
  firebase: SiFirebase,
  flutter: SiFlutter,
  git: SiGit,
  github: SiGithub,
  health: FaHeartPulse,
  java: FaJava,
  javascript: SiJavascript,
  mysql: SiMysql,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  php: SiPhp,
  postgresql: SiPostgresql,
  python: SiPython,
  react: SiReact,
  route: TbRoute,
  sass: SiSass,
  sensor: TbDeviceWatch,
  sql: FaDatabase,
  supabase: SiSupabase,
  tailwind: SiTailwindcss,
  typescript: SiTypescript,
  vscode: VscCode,
  wearable: TbDeviceWatch,
};

export function StackItem({ item }: { item: StackItemData }) {
  const Icon = icons[item.iconKey] ?? FaDatabase;
  const exploring = item.status === "exploring";

  return (
    <li
      aria-label={`${item.name}, ${exploring ? "currently exploring" : "used"}`}
      className={`group flex min-h-16 items-center gap-3 rounded-xl border px-4 py-3 outline-none transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_10px_35px_rgba(255,141,199,.08)] focus-visible:-translate-y-0.5 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/35 max-[768px]:min-h-24 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-2 max-[768px]:px-3 max-[768px]:py-3 ${exploring ? "border-dashed border-white/15 bg-transparent" : "border-white/10 bg-white/[.025]"}`}
      tabIndex={0}
    >
      <Icon
        aria-hidden="true"
        className={`size-6 shrink-0 transition-colors ${exploring ? "text-muted group-hover:text-accent group-focus-visible:text-accent" : "text-ink group-hover:text-accent group-focus-visible:text-accent"}`}
      />
      <span className="min-w-0 flex-1 break-words text-sm font-bold leading-tight max-[768px]:w-full max-[768px]:flex-none">
        {item.name}
      </span>
      <span
        className={`shrink-0 font-mono text-[9px] tracking-[.1em] uppercase ${exploring ? "text-accent/75" : "text-[#c9a8ff]"}`}
      >
        {exploring ? "exploring" : "used"}
      </span>
    </li>
  );
}

export function StackGroup({
  group,
  line,
}: {
  group: StackGroupData;
  line: number;
}) {
  const exploring = group.key === "currentlyExploring";

  return (
    <section
      aria-labelledby={`stack-${group.key}`}
      className={`grid grid-cols-[44px_1fr] border-t border-white/10 first:border-t-0 max-sm:grid-cols-1 ${exploring ? "bg-accent/[.025]" : ""}`}
    >
      <span
        aria-hidden="true"
        className="border-r border-white/10 py-7 text-center font-mono text-[10px] text-white/20 max-sm:hidden"
      >
        {String(line).padStart(2, "0")}
      </span>
      <div className="min-w-0 p-[clamp(20px,3vw,34px)]">
        <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-[#c9a8ff]">&quot;{group.key}&quot;</span>
          <span className="text-white/30">:</span>
          <h3
            className="m-0 text-xs font-normal text-muted"
            id={`stack-${group.key}`}
          >
            [ {group.label}
            {exploring ? " · experimental dependencies" : ""} ]
          </h3>
        </div>
        <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0 max-lg:grid-cols-3 max-[600px]:grid-cols-2 max-[380px]:gap-2">
          {group.items.map((item) => (
            <StackItem item={item} key={item.name} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PackagePanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d12] shadow-2xl shadow-black/50">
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
      <div className="flex border-b border-white/10 bg-[#121219] font-mono text-xs">
        <span className="border-t-2 border-t-accent border-r border-white/10 bg-[#181820] px-5 py-3">
          package.json
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#101016] px-5 py-3 font-mono text-[10px] text-muted max-sm:flex-wrap">
        <span>
          portfolio <span className="px-1 text-white/25">/</span> package.json
        </span>
        <span className="text-accent">dependencies</span>
      </div>
      <div aria-label="Portfolio technology dependencies">
        <div className="grid grid-cols-[44px_1fr] max-sm:grid-cols-1">
          <span
            aria-hidden="true"
            className="border-r border-white/10 py-5 text-center font-mono text-[10px] text-white/20 max-sm:hidden"
          >
            01
          </span>
          <div className="px-[clamp(20px,3vw,34px)] py-5 font-mono text-sm">
            <span className="text-white/35">&#123;</span>
          </div>
        </div>
        {stackGroups.map((group, index) => (
          <StackGroup group={group} key={group.key} line={index + 2} />
        ))}
        <div className="grid grid-cols-[44px_1fr] border-t border-white/10 max-sm:grid-cols-1">
          <span
            aria-hidden="true"
            className="border-r border-white/10 py-5 text-center font-mono text-[10px] text-white/20 max-sm:hidden"
          >
            08
          </span>
          <div className="px-[clamp(20px,3vw,34px)] py-5 font-mono text-sm">
            <span className="text-white/35">&#125;</span>
          </div>
        </div>
      </div>
      <div className="flex h-7 items-center justify-between bg-accent px-4 font-mono text-[10px] font-bold text-[#1b0d15]">
        <span>main* · JSON</span>
        <span>UTF-8 &nbsp; Spaces: 2</span>
      </div>
    </div>
  );
}

export function StackSection() {
  return (
    <section
      className="border-y border-white/10 bg-[#09090d] py-28"
      id="stack"
      aria-labelledby="stack-heading"
    >
      <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
        <header className="mb-12">
          <p className="eyebrow">Stack &amp; Tools</p>
          <h2 className="section-title" id="stack-heading">
            The tools behind the build.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            A practical collection of languages, frameworks, services, and tools
            used across my software, design, and research projects.
          </p>
        </header>
        <PackagePanel />
      </div>
    </section>
  );
}
