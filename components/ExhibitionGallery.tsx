import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

const exhibits = [
  {slug:"alera", position:"center", number:"01", image:"/projects/alera/caregiver-home-dashboard.jpg", alt:"Alera caregiver dashboard", label:"Care station"},
  {slug:"bohol-vintage-cars", position:"left", number:"02", image:"/projects/bohol-vintage-cars/customer-home-vintage-hero.jpg", alt:"Vintage Cars customer website", label:"Vintage garage"},
  {slug:"flashback", position:"right", number:"03", image:"/projects/flashback/current-dashboard.png", alt:"FlashBack dashboard", label:"Memory garden"},
] as const;
type Exhibit = typeof exhibits[number];

function GardenLandscape() {
  return <svg className="garden-landscape" viewBox="0 0 1120 690" aria-hidden="true">
    <defs>
      <pattern id="garden-tile" width="64" height="32" patternUnits="userSpaceOnUse"><path d="M0 16 32 0 64 16 32 32Z" fill="none" stroke="#746484" strokeOpacity=".23"/></pattern>
      <g id="garden-tree">
        <ellipse cx="0" cy="9" rx="24" ry="10" fill="#0d0d12" opacity=".55"/>
        <path d="M-5 3V-42L6-45V3L0 8Z" fill="#69506d"/>
        <path d="M0-94 35-65 28-25 0-12-34-30-38-64Z" fill="#514664"/>
        <path d="M0-94 35-65 0-48-38-64Z" fill="#b497c2"/>
        <path d="M0-48 35-65 28-25 0-12Z" fill="#6b527f"/>
        <path d="M-38-64 0-48 0-12-34-30Z" fill="#8b739b"/>
        <path d="M-22-66-12-73 0-67-10-60Z" fill="#ff8dc7" opacity=".8"/>
      </g>
      <g id="garden-lamp"><ellipse rx="13" ry="6" fill="#11101b"/><path d="M0 0V-37" stroke="#9c88ff" strokeWidth="4"/><path d="m-9-38 9-6 9 6-9 5Z" fill="#ffd2e9"/><circle cy="-39" r="14" fill="#ff8dc7" opacity=".13"/></g>
      <g id="garden-bush"><path d="m-25 0 5-20 18-9 22 10 8 19-28 12Z" fill="#44364f"/><path d="m-20-20 18-9 22 10-21 10Z" fill="#9376ab"/><path d="m-12-18 6-6 7 5-6 5Z" fill="#ff8dc7"/></g>
    </defs>
    {/* A cutaway island with terraces, paths, and planted borders. */}
    <path d="M44 336 475 104 601 112 1090 348 1090 404 656 645 496 648 44 402Z" fill="#0a0910" opacity=".65" transform="translate(0 22)"/>
    <path d="M44 316 480 91 610 105 1090 337 1090 384 650 625 496 630 44 365Z" fill="#242032"/>
    <path d="M44 316 480 91 610 105 1090 337 650 578 496 582Z" fill="#3d354d" stroke="#837095" strokeWidth="2"/>
    <path d="M44 316 480 91 610 105 1090 337 650 578 496 582Z" fill="url(#garden-tile)"/>
    <path d="M44 316 496 582 650 578 1090 337V384L650 625 496 630 44 365Z" fill="#282234"/>
    <path d="M44 316 496 582 650 578 1090 337" stroke="#bd91c4" strokeOpacity=".55" strokeWidth="3" fill="none"/>
    {/* Branching pale paths tie the three attractions together. */}
    <path d="m545 512 40-28-162-86 160-85 147 72 38-22-187-97-226 126Z" fill="#a18aaf" opacity=".72"/>
    <path d="M570 492 570 542M417 398 300 337M734 387 882 453" stroke="#d8b9da" strokeWidth="3" strokeDasharray="9 9" fill="none"/>
    {/* Low, distinct terrain: plaza, garage driveway, learning lawn. */}
    <path d="m356 258 197-104 204 106-202 112Z" fill="#7e6795" stroke="#c5a9db" strokeWidth="2"/>
    <path d="m356 258 199 114 202-112v18L555 392 356 278Z" fill="#50405f"/>
    <path d="m93 348 194-104 155 82-194 106Z" fill="#272634" stroke="#b59cbe" strokeWidth="2"/>
    <path d="m93 348 155 84 194-106v10L248 443 93 359Z" fill="#1b1825"/>
    <path d="m683 447 184-100 171 91-185 103Z" fill="#665276" stroke="#bba1cb" strokeWidth="2"/>
    <path d="m683 447 170 94 185-103v12L853 554 683 460Z" fill="#3a2f4b"/>
    <path d="m116 350 178-96M151 370 329 274" stroke="#e4c6dd" strokeWidth="2" strokeDasharray="14 12"/>
    <use href="#garden-tree" transform="translate(458 170) scale(.85)"/><use href="#garden-tree" transform="translate(677 175) scale(1.05)"/>
    <use href="#garden-tree" transform="translate(119 298) scale(.85)"/><use href="#garden-tree" transform="translate(1006 339) scale(.9)"/>
    <use href="#garden-tree" transform="translate(632 556) scale(.8)"/>
    <use href="#garden-bush" transform="translate(348 469)"/><use href="#garden-bush" transform="translate(943 478)"/>
    <use href="#garden-bush" transform="translate(740 223) scale(.8)"/>
    <use href="#garden-lamp" transform="translate(405 418)"/><use href="#garden-lamp" transform="translate(715 405)"/><use href="#garden-lamp" transform="translate(539 534)"/>
    {/* A tiny resting bench, facing the care plaza. */}
    <g transform="translate(440 489)"><path d="m-30-14 48-24 27 14-48 24Z" fill="#c59cbb"/><path d="m-30-14 27 14v8l-27-14ZM-3 0 45-24v8L-3 8Z" fill="#69516f"/><path d="M-21-4v13M31-10v13" stroke="#8b7598" strokeWidth="5"/><path d="m-30-14 0-18 48-24v18Z" fill="#a681a5"/></g>
    <text x="56" y="662" fill="#b5b0bd" fontSize="11" fontFamily="monospace" letterSpacing="2">WORLD 01 / THE SOFTWARE GARDEN</text>
  </svg>;
}

function CareProp() {
 return <svg className="garden-prop" viewBox="0 0 320 270" aria-hidden="true">
  <ellipse cx="122" cy="229" rx="91" ry="19" fill="#14101e" opacity=".5"/>
  {/* Wearable sculpture, not a product UI or measured reading. */}
  <g transform="translate(103 139) rotate(-18)">
   <path d="M-30-100 26-100 35-46 33 48 21 96-24 96-36 48-35-45Z" fill="#8c78a8" stroke="#c8b3e0" strokeWidth="3"/>
   <path d="M-22-89 18-89M-22-75 18-75M-18 73 18 73M-18 86 18 86" stroke="#554362" strokeWidth="5"/>
   <circle cx="5" cy="5" r="60" fill="#41354f"/><circle r="60" fill="#b6a2cb" stroke="#e1cbe8" strokeWidth="3"/>
   <circle r="51" fill="#171322" stroke="#675381" strokeWidth="3"/>
   <path d="M-33 0h15l8-15 14 30 10-20 9 5h12" fill="none" stroke="#ff8dc7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
   <circle cx="53" cy="7" r="7" fill="#9c88ff"/>
  </g>
  <path d="m189 226 21-11 27 12-21 12Z" fill="#ff8dc7" opacity=".8"/>
  <path d="M153 97q29-25 51-2M160 108q20-17 36-1" stroke="#d2bcff" strokeWidth="3" fill="none" strokeLinecap="round"/>
 </svg>;
}
function CarProp() {
 return <svg className="garden-prop" viewBox="0 0 320 220" aria-hidden="true">
  <ellipse cx="139" cy="177" rx="118" ry="26" fill="#100d18" opacity=".65" transform="rotate(-10 139 177)"/>
  {/* Stylized original vintage coupe sculpture. */}
  <g transform="translate(5 42)">
   <path d="m25 93 24-34 47-14 40-30 66-2 43 24 31 12 21 30-11 32-38 18-168 27-46-17Z" fill="#9d638b" stroke="#e7b5d2" strokeWidth="2"/>
   <path d="m49 59 47-14 40-30 66-2 43 24-49 9-33 36-100 24-38-13Z" fill="#e5a2c8"/>
   <path d="m112 43 29-24 59-2 30 18-44 8-24 26Z" fill="#5f506f" stroke="#f1d0e4" strokeWidth="2"/>
   <path d="m170 75 25-29 50-9 31 12 21 30-45 21Z" fill="#80587e"/>
   <path d="m25 93 38 13 100-24 7-7 82 25 45-21-11 32-38 18-168 27-46-17Z" fill="#b778a1"/>
   <path d="m80 119 163-29M83 132 239 104" stroke="#f6d2e1" strokeWidth="3" opacity=".8"/>
   <path d="M36 112 62 119 62 132 37 124Z" fill="#f7d6c9"/>
   <path d="m31 132 39 15 16-4" stroke="#d7c4d8" strokeWidth="6" fill="none"/>
   <g transform="translate(95 142) rotate(16)"><ellipse rx="20" ry="29" fill="#17131f"/><ellipse rx="12" ry="20" fill="#b9a4c3"/><ellipse rx="6" ry="11" fill="#55435e"/></g>
   <g transform="translate(249 116) rotate(16)"><ellipse rx="19" ry="27" fill="#17131f"/><ellipse rx="11" ry="18" fill="#b9a4c3"/><ellipse rx="5" ry="10" fill="#55435e"/></g>
   <path d="m260 65 25-10 7 12-25 10Z" fill="#fbe5d7"/>
  </g>
 </svg>;
}
function DeckProp() {
 return <svg className="garden-prop" viewBox="0 0 320 220" aria-hidden="true">
   <ellipse cx="130" cy="190" rx="89" ry="17" fill="#171020" opacity=".6"/>
   <g transform="translate(115 99) rotate(-22)"><rect x="-61" y="-70" width="122" height="146" rx="8" fill="#483658"/><rect x="-66" y="-76" width="122" height="146" rx="8" fill="#9c88ff" stroke="#e4d5ff" strokeWidth="2"/><path d="m-35-39 60 0m-60 15h43" stroke="#453759" strokeWidth="5" strokeLinecap="round"/></g>
   <g transform="translate(148 108) rotate(14)"><rect x="-55" y="-66" width="116" height="144" rx="8" fill="#714765"/><rect x="-60" y="-73" width="116" height="144" rx="8" fill="#ff8dc7" stroke="#ffd2e9" strokeWidth="2"/><text x="-2" y="18" fill="#553249" fontSize="54" textAnchor="middle" fontWeight="bold">?</text></g>
   <g transform="translate(92 129) rotate(-7)"><rect x="-57" y="-64" width="114" height="140" rx="8" fill="#816985"/><rect x="-63" y="-71" width="114" height="140" rx="8" fill="#f1d9ed" stroke="#fff1fa" strokeWidth="2"/><text x="-6" y="9" fill="#5b426c" fontSize="34" textAnchor="middle" fontWeight="bold">Aa</text><path d="M-37 25h60M-37 36h44" stroke="#a28aa9" strokeWidth="4" strokeLinecap="round"/></g>
   <path d="m32 36 4-11 4 11 11 4-11 4-4 11-4-11-11-4Z" fill="#ff8dc7"/><path d="m194 172 3-8 3 8 8 3-8 3-3 8-3-8-8-3Z" fill="#d0bbff"/>
 </svg>;
}
function Station({exhibit, project}:{exhibit:Exhibit;project:Project}) {
 return <div className={`garden-station garden-station--${exhibit.position}`}>
   <div className="garden-device"><div className="garden-screen"><Image src={exhibit.image} alt={exhibit.alt} fill sizes="(max-width:900px) 160px, 15vw" className="object-contain"/></div></div>
   {exhibit.position==="center"?<CareProp/>:exhibit.position==="left"?<CarProp/>:<DeckProp/>}
   <Link className="garden-marker" href={`/projects/${project.slug}`}><span className="text-accent">{exhibit.number}</span>{project.title}<span aria-hidden="true">↗</span></Link>
 </div>;
}
export function ExhibitionGallery({projects}:{projects:Project[]}) {
 const selected=exhibits.flatMap(exhibit=>{const project=projects.find(item=>item.slug===exhibit.slug);return project?[{exhibit,project}]:[];});
 const additional=projects.filter(project=>!exhibits.some(exhibit=>exhibit.slug===project.slug));
 return <div className="gallery-content">
   <header className="gallery-heading"><p className="eyebrow">01 / Software exhibition</p><h2 className="section-title" id="gallery-heading">Built from curiosity.</h2><p className="gallery-description">A little world of things I&apos;ve built. Pick an installation to explore its story.</p></header>
   <div className="gallery-exhibition">
    <div className="garden-map"><GardenLandscape/>{selected.map(({exhibit,project})=><Station key={project.slug} exhibit={exhibit} project={project}/>)}</div>
    <div className="garden-details">{selected.map(({exhibit,project})=><article className="gallery-plaque" id={project.slug} key={project.slug}><p className="gallery-index">{exhibit.number} / {exhibit.label}</p><h3>{project.title}</h3><p className="gallery-description">{project.summary}</p><Link className="gallery-link" href={`/projects/${project.slug}`}>View case study <span aria-hidden="true">↗</span><span className="sr-only">: {project.title}</span></Link></article>)}</div>
   </div>
   <nav className="gallery-archive" aria-label="Additional software projects"><p className="gallery-index">Also in the collection</p>{additional.map(project=><Link key={project.slug} className="gallery-link" href={`/projects/${project.slug}`}>{project.title} <span aria-hidden="true">↗</span></Link>)}</nav>
 </div>;
}
