import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

const exhibits = [
  { slug: "alera", position: "center", number: "01", image: "/projects/alera/caregiver-home-dashboard.jpg", alt: "Alera caregiver dashboard", form: "phone" },
  { slug: "bohol-vintage-cars", position: "left", number: "02", image: "/projects/bohol-vintage-cars/customer-home-vintage-hero.jpg", alt: "Bohol Vintage Cars customer website", form: "monitor" },
  { slug: "flashback", position: "right", number: "03", image: "/projects/flashback/current-dashboard.png", alt: "FlashBack current dashboard", form: "deck" },
] as const;

type Exhibit = (typeof exhibits)[number];

function ExhibitDisplay({ exhibit, project }: { exhibit: Exhibit; project: Project }) {
  return (
    <article className={`gallery-exhibit gallery-exhibit--${exhibit.position}`} id={project.slug}>
      <figure className={`gallery-object gallery-object--${exhibit.form}`}>
        <div className="gallery-object-light" aria-hidden="true" />
        <div className="gallery-contact" aria-hidden="true" />
        <div className="gallery-pedestal" aria-hidden="true"><span>{exhibit.number}</span></div>
        <div className="gallery-installation">
        <div className="gallery-device">
          <div className="gallery-screen">
            <Image src={exhibit.image} alt={exhibit.alt} fill sizes="(max-width: 767px) 75vw, 30vw" className="object-contain" />
          </div>
        </div>
        {exhibit.form === "phone" && <div className="gallery-watch" aria-hidden="true"><span>•</span></div>}
        {exhibit.form === "deck" && <div className="gallery-deck" aria-hidden="true"><span /><span /><span>AB</span></div>}
        </div>
      </figure>
      <div className="gallery-plaque">
        <p className="gallery-index">EXHIBIT {exhibit.number} / {project.category}</p>
        <h3>{project.title}</h3>
        <p className="gallery-description">{project.summary}</p>
        <Link className="gallery-link" href={`/projects/${project.slug}`}>View case study <span aria-hidden="true">↗</span><span className="sr-only">: {project.title}</span></Link>
      </div>
    </article>
  );
}

export function ExhibitionGallery({ projects }: { projects: Project[] }) {
  const additional = projects.filter(project => !exhibits.some(exhibit => exhibit.slug === project.slug));
  return (
    <div className="gallery-content">
      <header className="gallery-heading">
        <p className="eyebrow">01 / Software exhibition</p>
        <h2 className="section-title" id="gallery-heading">Built from curiosity.</h2>
        <p className="gallery-description">Three selected builds, each with a story behind the screen.</p>
      </header>
      <div className="gallery-exhibition">
        <div className="gallery-world" aria-hidden="true">
          <div className="gallery-floor" />
          <div className="gallery-floor-edge" />
          <div className="gallery-world-path" />
          <div className="gallery-world-marker gallery-world-marker--a" />
          <div className="gallery-world-marker gallery-world-marker--b" />
          <div className="gallery-world-marker gallery-world-marker--c" />
          <span className="gallery-world-caption">SECTOR 01 // SELECTED BUILDS</span>
        </div>
        {exhibits.map(exhibit => {
          const project = projects.find(item => item.slug === exhibit.slug);
          return project ? <ExhibitDisplay key={exhibit.slug} exhibit={exhibit} project={project} /> : null;
        })}
      </div>
      <nav className="gallery-archive" aria-label="Additional software projects">
        <p className="gallery-index">Also in the collection</p>
        {additional.map(project => <Link key={project.slug} className="gallery-link" href={`/projects/${project.slug}`}>{project.title} <span aria-hidden="true">↗</span></Link>)}
      </nav>
    </div>
  );
}
