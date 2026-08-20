export type ProjectScreenshot = {
  alt: string;
  caption: string;
  type: "desktop" | "mobile";
} & (
  | { src: `/projects/${string}`; placeholder?: never }
  | { src?: never; placeholder: string }
);

export type ProjectDemo = {
  title: string;
  description: string;
  liveUrl?: string;
  videoSrc?: `/projects/${string}.mp4`;
};

export type TechnologyIconKey =
  | "database"
  | "fedora"
  | "figma"
  | "flutter"
  | "health-connect"
  | "linux"
  | "postgresql";

export type ProjectMediaItem = {
  type: "video" | "image";
  src?: `/projects/${string}`;
  placeholder?: string;
  alt: string;
  title?: string;
  caption?: string;
  orientation?: "portrait" | "landscape" | "square";
  device?: "phone" | "browser" | "tablet" | "watch" | "none";
  poster?: `/projects/${string}`;
  externalUrl?: string;
};

export type ProjectType = "software" | "research" | "competition" | "collaboration" | "design";
export type ProjectStatus = "complete" | "in-development" | "prototype" | "proof-of-concept";
export type ProjectSection = "software" | "innovation" | "design" | "small" | "smaller";
export type ShowcaseDevice = "phone" | "browser" | "tablet" | "watch" | "laptop";

export type ShowcaseVisual = {
  device: ShowcaseDevice;
  alt: string;
  src?: `/projects/${string}`;
  placeholder: string;
};

export type ProjectShowcase = {
  headline: string;
  description: string;
  backgroundLabel: string;
  visuals: ShowcaseVisual[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  tags: string[];
  technologyIconKeys?: Partial<Record<string, TechnologyIconKey>>;
  featured: boolean;
  projectType: ProjectType;
  section: ProjectSection;
  accent: string;
  status?: ProjectStatus;
  statusLabel?: string;
  awardLabels?: string[];
  contributionLabel?: string;
  relatedProject?: {
    slug: string;
    label: string;
    description: string;
  };
  highlights: string[];
  links?: { label: string; href: string; kind?: "repository" | "live-demo" | "other" }[];
  screenshots?: ProjectScreenshot[];
  demos?: ProjectDemo[];
  media?: ProjectMediaItem[];
  caseStudy?: {
    overview: string;
    architecture: string;
    challenges: string[];
    sections?: {
      label: string;
      title: string;
      body?: string;
      items?: string[];
    }[];
  };
  implementedFeatures?: string[];
  comingSoonFeatures?: string[];
  evolution?: {
    stage: string;
    title: string;
    description: string;
    tags: string[];
    status: "Original" | "Intermediate" | "Current";
  }[];
  showcase?: ProjectShowcase;
};

export const projects: Project[] = [
  {
    slug: "alera",
    title: "Alera",
    category: "Capstone Project",
    summary: "Smartwatch-assisted elderly health monitoring software for clearer caregiver awareness.",
    description:
      "Alera turns wearable-generated health data into caregiver-friendly dashboards, alerts, reminders, and trend insights. The project combines healthcare research, rule-based decision support, database design, and mobile UX.",
    tags: ["Flutter", "Health Connect", "PostgreSQL", "DSS", "UI/UX"],
    technologyIconKeys: {
      Flutter: "flutter",
      "Health Connect": "health-connect",
      PostgreSQL: "postgresql",
      DSS: "database",
      "UI/UX": "figma"
    },
    featured: true,
    projectType: "software",
    section: "software",
    accent: "AL",
    status: "in-development",
    statusLabel: "Capstone Project · In Development",
    showcase: {
      headline: "Care, translated into clearer signals.",
      description: "Smartwatch-assisted elderly health monitoring software supported by wireframes, architecture, alert logic, research, caregiver workflows, and implementation planning.",
      backgroundLabel: "Assisted care",
      visuals: [
        {
          device: "phone",
          alt: "Alera caregiver home dashboard UI study",
          src: "/projects/alera/caregiver-home-dashboard.jpg",
          placeholder: "/projects/alera/caregiver-home-dashboard.jpg"
        },
        {
          device: "phone",
          alt: "Alera alert detail UI study",
          src: "/projects/alera/alert-detail.jpg",
          placeholder: "/projects/alera/alert-detail.jpg"
        }
      ]
    },
    media: [
      {
        type: "image",
        src: "/projects/alera/caregiver-home-dashboard.jpg",
        alt: "Alera caregiver home dashboard UI study",
        title: "Caregiver dashboard",
        caption: "A caregiver-facing overview combining patient status, active alerts, vital summaries, and daily insights.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/people-list.jpg",
        alt: "Alera people list UI study",
        title: "People under care",
        caption: "A compact patient list surfaces health status, active alerts, reminders, and connected-device battery levels.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/patient-overview.jpg",
        alt: "Alera patient overview UI study",
        title: "Patient overview",
        caption: "The patient view brings monitoring status, care risk, device connectivity, and recent alerts into one screen.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/patient-vitals-overview.jpg",
        alt: "Alera patient vitals UI study",
        title: "Vitals at a glance",
        caption: "Heart rate, SpO₂, activity, alert history, and reminders are grouped into caregiver-friendly cards.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/alerts-list.jpg",
        alt: "Alera alerts list UI study",
        title: "Alert center",
        caption: "Active and historical alerts are organized by type and severity for quick caregiver review.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/alert-detail.jpg",
        alt: "Alera high heart rate alert detail UI study",
        title: "Alert details",
        caption: "A warning view explains the reading, threshold, duration, current context, and connected monitoring devices.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/alert-detail-timeline.jpg",
        alt: "Alera alert timeline and actions UI study",
        title: "Alert timeline and actions",
        caption: "The detailed alert flow records timeline context and gives caregivers direct acknowledge, resolve, call, and message actions.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/patient-reminders.jpg",
        alt: "Alera patient reminders UI study",
        title: "Care reminders",
        caption: "Missed and upcoming care tasks are presented with quick actions for follow-up and resolution.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/caregiver-insights-reminders.jpg",
        alt: "Alera caregiver insights and reminders UI study",
        title: "Daily insights",
        caption: "Daily summaries combine trends, activity, missed medication, sleep observations, and upcoming monitoring reminders.",
        orientation: "portrait",
        device: "phone"
      }
    ],
    relatedProject: {
      slug: "pulsepal",
      label: "Evolved from PulsePal",
      description: "PulsePal was the earlier competition-stage prototype whose core healthcare concept evolved into Alera as a capstone software product."
    },
    links: [
      {
        label: "Open Alera Figma UI study",
        href: "https://www.figma.com/design/biePwqVocjqt927LqrXMS2/Alera---Digital-Health-Monitor?node-id=34-212&t=oLkON4Fnd4gmJyEA-0",
        kind: "other"
      }
    ],
    highlights: [
      "Designed alert rules for heart rate, SpO₂, inactivity, falls, and device status.",
      "Created caregiver workflows, patient dashboards, and reminder escalation logic.",
      "Planned an adapter architecture for wearable and external health-app data."
    ],
    caseStudy: {
      overview:
        "Alera is a capstone software product currently in development. Its foundation includes healthcare research, wireframes, caregiver and patient workflows, database design, system architecture, alert logic, and implementation planning; it should not be read as a finished or deployed production system.",
      architecture:
        "The planned system architecture organizes wearable and external health-app data behind adapters, then connects that data to PostgreSQL-backed records, rule-based alert logic, caregiver-facing views, patient dashboards, reminders, and escalation workflows. These elements document the intended implementation and remain part of an in-development capstone.",
      challenges: [
        "Translating health-monitoring research into understandable caregiver workflows and explicit alert rules.",
        "Planning a data model and adapter architecture that can separate wearable inputs from application logic.",
        "Keeping wireframes, database design, system planning, and implementation work aligned as the capstone develops."
      ],
      sections: [
        {
          label: "Development story",
          title: "From competition prototype to capstone product",
          body: "Alera develops the earlier PulsePal concept into a more thoroughly planned capstone software product. The current work is supported by research, workflows, wireframes, data design, architecture, and alert-logic planning while implementation continues."
        }
      ]
    }
  },
  {
    slug: "raidiology",
    title: "RAiDIOLOGY",
    category: "AI · Medical Imaging",
    summary: "An AI-assisted radiology concept designed to support limited radiologist capacity.",
    description:
      "RAiDIOLOGY combines DICOM/PACS workflows with AI-assisted analysis to help prioritize cases and support medical imaging review. It was developed for the DICT AI.deas competition.",
    tags: ["AI", "DICOM", "PACS", "Product Design"],
    featured: true,
    projectType: "competition",
    section: "innovation",
    accent: "RX",
    status: "proof-of-concept",
    statusLabel: "Award-Winning Proof of Concept",
    awardLabels: [
      "🏆 AI.DEAS FOR IMPACT CHAMPION",
      "4TH PLACE — 2024 PSC 9 REGION VII",
      "BEST PITCH PRESENTER — 2024 PSC 9 REGION VII"
    ],
    showcase: {
      headline: "AI assistance designed around the radiology workflow.",
      description: "An award-winning proof of concept proposing AI-assisted image review, prioritization, and workflow support within DICOM/PACS-oriented radiology environments.",
      backgroundLabel: "Review · assist · prioritize",
      visuals: [
        {
          device: "browser",
          alt: "RAiDIOLOGY DICOM viewer concept with AI-assisted image selection and summary",
          src: "/projects/raidiology/pitch-deck-cover.png",
          placeholder: "/projects/raidiology/product-demo-ai-selection.png"
        }
      ]
    },
    media: [
      {
        type: "image",
        src: "/projects/raidiology/pitch-deck-cover.png",
        alt: "RAiDIOLOGY pitch deck cover",
        title: "The concept",
        caption: "The competition pitch introduced RAiDIOLOGY as an MRI viewer concept designed to assist radiologists in accelerating the reading process.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/problem.png",
        alt: "RAiDIOLOGY pitch deck problem slide",
        title: "Problem framing",
        caption: "The proposal framed delays in diagnostic imaging and limited radiologist capacity as the healthcare workflow problem to address.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/solution.png",
        alt: "RAiDIOLOGY proposed solution slide",
        title: "Proposed solution",
        caption: "The concept centers on faster image interpretation, reduced backlogs, and workflow support for radiologists.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/features.png",
        alt: "RAiDIOLOGY feature overview",
        title: "Core features",
        caption: "The proposed product combines a DICOM viewer, AI-powered image analysis, data-driven insights, and workflow optimization.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/product-demo-dicom-viewer.png",
        alt: "RAiDIOLOGY DICOM viewer proof-of-concept screen",
        title: "DICOM viewer concept",
        caption: "A product-demonstration slide showing the proposed medical-imaging viewer interface.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/raidiology/product-demo-highlight-summary.png",
        alt: "RAiDIOLOGY proof-of-concept highlighting areas of concern with a summary",
        title: "Areas of concern",
        caption: "The demonstration explores highlighting areas of concern and presenting a supporting summary for review.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/raidiology/product-demo-ai-selection.png",
        alt: "RAiDIOLOGY AI selection tool concept with selected-area summary",
        title: "AI-assisted selection",
        caption: "A proposed selection tool demonstrates how a radiologist could inspect a chosen region alongside an AI-generated summary.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/raidiology/target-market.png",
        alt: "RAiDIOLOGY target market slide",
        title: "Target users",
        caption: "The pitch identified hospitals, private healthcare providers, radiologists, and medical professionals as its target market.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/competitor-analysis.png",
        alt: "RAiDIOLOGY competitor analysis slide",
        title: "Competitive positioning",
        caption: "The competition materials compared the concept against other imaging and AI-assisted radiology products across workflow-oriented capabilities.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/business-model-canvas.png",
        alt: "RAiDIOLOGY business model canvas",
        title: "Business model",
        caption: "The pitch deck also explored partners, activities, users, channels, resources, costs, and subscription-based revenue assumptions.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/aideas-for-impact-champion-trophy.jpg",
        alt: "AI.DEAS for Impact 2024 Central Visayas Regional Pitching Champion trophy",
        title: "AI.DEAS for Impact Champion",
        caption: "RAiDIOLOGY received the Champion award at the 2024 AI.DEAS for Impact Central Visayas Regional Pitching.",
        orientation: "portrait",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/psc9-top-five-results.jpg",
        alt: "Philippine Startup Challenge 9 Region VII Top 5 results showing RAiDIOLOGY in fourth place",
        title: "PSC 9 Region VII — 4th Place",
        caption: "The Philippine Startup Challenge 9 Region VII results placed RAiDIOLOGY fourth among the regional Top 5 finalists.",
        orientation: "square",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/psc9-best-pitch-presenter-certificate.jpg",
        alt: "Certificate recognizing Zakaris RAiDIOLOGY as Best Pitch Presenter at Philippine Startup Challenge 9 Region VII",
        title: "Best Pitch Presenter",
        caption: "The team was also recognized as Best Pitch Presenter during the Central Visayas Philippine Startup Challenge 9 Regional Pitching Competition.",
        orientation: "landscape",
        device: "none"
      },
      {
        type: "image",
        src: "/projects/raidiology/team.png",
        alt: "RAiDIOLOGY Zakaris team slide",
        title: "Zakaris team",
        caption: "The project was developed and pitched as a team competition entry under Zakaris.",
        orientation: "landscape",
        device: "none"
      }
    ],
    highlights: [
      "Framed the system around a concrete healthcare capacity problem.",
      "Designed the solution architecture and product positioning.",
      "Developed pitch, workflow, research, product-planning, and competition materials."
    ],
    caseStudy: {
      overview:
        "RAiDIOLOGY is an award-winning healthcare innovation concept developed for the DICT AI.deas competition. It is a proof of concept and technical proposal for AI-assisted radiology workflows, supported by research, pitch decks, workflow diagrams, product planning, and competition materials—not a completed or deployed software platform.",
      architecture:
        "The proposal places AI-assisted analysis within a DICOM/PACS-oriented imaging workflow to support case prioritization and medical-image review. This describes the proposed technical direction presented through planning and workflow materials; it does not represent a production integration.",
      challenges: [
        "Framing limited radiologist capacity as a focused healthcare workflow problem.",
        "Turning research into a credible product concept, proposed workflow, and technical presentation.",
        "Communicating scope accurately while presenting a compelling competition proof of concept."
      ],
      sections: [
        {
          label: "Problem addressed",
          title: "Supporting constrained radiology capacity",
          body: "The concept responds to limited radiologist capacity by exploring how AI-assisted review and prioritization could support medical-imaging workflows."
        },
        {
          label: "Innovation concept",
          title: "AI assistance within an imaging workflow",
          body: "RAiDIOLOGY proposes combining DICOM/PACS-oriented workflows with AI-assisted analysis to help prioritize cases and support review. It remains a technical proposal and proof of concept."
        },
        {
          label: "Research and validation",
          title: "A research-led competition proposal",
          body: "Research and workflow analysis informed the problem framing, product direction, and supporting competition materials. No clinical validation or deployed-system results are claimed."
        },
        {
          label: "Pitch development",
          title: "From workflow diagrams to competition materials",
          body: "The project was developed through pitch decks, workflow diagrams, product planning, and technical proposal materials for the DICT AI.deas competition."
        }
      ]
    }
  },
  {
    slug: "pulsepal",
    title: "PulsePal",
    category: "Healthcare Innovation · Competition Prototype",
    summary: "An earlier competition-stage healthcare prototype whose core concept evolved into the Alera capstone project.",
    description:
      "PulsePal is a competition-stage prototype and the earlier project in Alera’s development story. It is presented as a concept predecessor, not as a finished or deployed healthcare product.",
    tags: [],
    featured: false,
    projectType: "competition",
    section: "innovation",
    accent: "PP",
    status: "prototype",
    statusLabel: "Competition-Stage Prototype",
    relatedProject: {
      slug: "alera",
      label: "Evolved into Alera",
      description: "PulsePal’s earlier healthcare concept became the starting point for Alera’s more extensive capstone research, design, architecture, and implementation planning."
    },
    highlights: [
      "Established the earlier competition-stage concept that later evolved into Alera.",
      "Documents an early point in the product’s project-evolution story.",
      "Remains clearly scoped as a prototype rather than a completed healthcare system."
    ],
    caseStudy: {
      overview:
        "PulsePal is the earlier competition-stage prototype that evolved into Alera. It is included to show the origin and development of the concept, not to present a separate finished or deployed system.",
      architecture:
        "Detailed technical architecture for PulsePal is not currently documented in the portfolio data. Its verified role here is as the conceptual predecessor to Alera.",
      challenges: [],
      sections: [
        {
          label: "Development story",
          title: "The concept before Alera",
          body: "PulsePal represents the earlier competition phase of the idea. Alera carries that concept forward as an in-development capstone supported by deeper research, workflow, data, architecture, alert-logic, and implementation planning."
        }
      ]
    }
  },
  {
    slug: "finley",
    title: "Finley",
    category: "Innovation · Team Collaboration",
    summary: "A collaborative innovation project to which Aki contributed as a supporting team member.",
    description:
      "Finley is included as a collaboration and contribution. Aki held a limited supporting role and is not presented as the project’s sole owner or developer.",
    tags: [],
    featured: false,
    projectType: "collaboration",
    section: "innovation",
    accent: "FN",
    status: "prototype",
    statusLabel: "Collaborative Project",
    contributionLabel: "Supporting Contributor",
    highlights: [
      "Contributed as a supporting team member rather than the project’s sole owner.",
      "Participated within a collaborative project context.",
      "Keeps individual contribution distinct from the wider team’s work."
    ],
    caseStudy: {
      overview:
        "Finley is a team collaboration presented to document Aki’s limited supporting contribution. Ownership and development belong to the wider team; this portfolio does not claim sole authorship.",
      architecture:
        "Architecture details and Aki’s exact technical responsibilities have not yet been verified in the portfolio data and should be added only when confirmed.",
      challenges: [],
      sections: [
        {
          label: "Contribution",
          title: "A limited supporting role",
          body: "Aki participated as a supporting contributor. Specific contribution details remain a placeholder until they can be documented accurately, and no claim of full project ownership is made."
        }
      ]
    }
  },
  {
    slug: "minnano",
    title: "Minnano",
    category: "E-commerce · Full Stack Prototype",
    summary: "A locally hosted storefront prototype with product discovery, variation-aware product pages, and a database-backed shopping basket.",
    description:
      "Minnano is a locally hosted full-stack e-commerce web application prototype. Its React storefront reads catalog and variation data from PHP endpoints backed by MySQL/MariaDB, then carries product choices into a persistent basket workflow for adding items, changing quantities or variations, calculating totals, and removing items.",
    tags: ["React", "React Router", "Axios", "Bootstrap", "SCSS", "PHP", "MariaDB"],
    featured: true,
    projectType: "software",
    section: "software",
    accent: "MN",
    status: "prototype",
    statusLabel: "Project Prototype",
    showcase: {
      headline: "A storefront built around the details.",
      description: "A locally hosted full-stack storefront prototype with product discovery, variation-aware product pages, and a persistent database-backed basket.",
      backgroundLabel: "Browse · choose · basket",
      visuals: [{
        device: "browser",
        alt: "Minnano storefront",
        src: "/projects/minnano/storefront.png",
        placeholder: "/projects/minnano/storefront.png"
      }]
    },
    media: [
      {
        type: "video",
        src: "/projects/minnano/storefront-demo.mp4",
        alt: "Minnano storefront walkthrough",
        title: "Storefront walkthrough",
        caption: "A walkthrough of Minnano's locally hosted shopping experience.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/minnano/storefront.png",
        alt: "Minnano storefront",
        title: "Product discovery",
        caption: "The main storefront for browsing available products.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/minnano/product-details.png",
        alt: "Minnano product details page",
        title: "Product details",
        caption: "Product information, variations, pricing, and quantity controls.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/minnano/cart.png",
        alt: "Minnano shopping cart",
        title: "Shopping basket",
        caption: "A persistent basket for reviewing and updating selected products.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/minnano/checkout.png",
        alt: "Minnano checkout page",
        title: "Checkout",
        caption: "The checkout stage of the storefront workflow.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/minnano/order-confirmation.png",
        alt: "Minnano order confirmation screen",
        title: "Order confirmation",
        caption: "Confirmation at the end of the prototype purchase flow.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/minnano/sign-in.png",
        alt: "Minnano sign-in interface",
        title: "Authentication",
        caption: "The sign-in interface used by the storefront prototype.",
        orientation: "landscape",
        device: "browser"
      }
    ],
    highlights: [
      "Loads a product catalog from PHP and supports keyword search across product names, descriptions, and tags.",
      "Routes from product cards to detail views with image thumbnails, ratings, variation-specific images and prices, quantity controls, and shipping-information UI.",
      "Persists basket items through PHP endpoints that add or merge products, retrieve joined product data, change quantities and variations, remove items, and calculate the displayed total."
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/exzestential-crisis/minnano-prototype", kind: "repository" }
    ],
    caseStudy: {
      overview:
        "The prototype explores the core path of a small online shop: browsing seeded merchandise, searching the catalog, inspecting a product and its available variations, selecting a quantity, and managing the resulting basket. The interface is divided into reusable React components for navigation, cards, ratings, image previews, dropdowns, product details, and basket controls. Bootstrap and React Bootstrap provide layout and interface primitives, while component-specific SCSS handles the storefront presentation.",
      architecture:
        "A Create React App client uses React Router for the home, search, product, and basket routes. The components call locally hosted PHP endpoints with Fetch and Axios over HTTP. Those endpoints use MySQLi and prepared statements to read and update a MySQL-compatible MariaDB schema containing products, variations, tags, users, and basket items; JSON responses carry the relational data back to React for rendering.",
      challenges: [
        "Combining normalized product, tag, variation, and basket records into frontend-friendly JSON while keeping the selected variation attached to each basket item.",
        "Synchronizing variation and quantity controls with database mutations, including merging duplicate product-and-variation additions and preventing quantities below one in the interface.",
        "Keeping product imagery and prices responsive to variation selection while supporting thumbnail navigation and passing product context through a dynamic product route."
      ]
    },
  },
  {
    slug: "flashback",
    title: "FlashBack",
    category: "Education · Evolving Full-Stack Project",
    summary: "A functional React, Express, and MySQL flashcard project now being rebuilt in Next.js and TypeScript with a more polished, responsive interface.",
    description:
      "FlashBack is an evolving study application for organizing folders, decks, and flashcards. It began as a functional academic full-stack build and is now undergoing an incomplete, from-scratch rebuild focused on modern architecture, responsive interaction, and more deliberate UI motion.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Framer Motion"],
    featured: true,
    projectType: "software",
    section: "software",
    accent: "FB",
    status: "in-development",
    statusLabel: "Active Rebuild · Incomplete",
    showcase: {
      headline: "Study tools, rebuilt with intention.",
      description: "An evolving full-stack flashcard project moving from a functional academic build to a polished Next.js and TypeScript experience.",
      backgroundLabel: "Focus · recall · repeat",
      visuals: [
        {
          device: "browser",
          alt: "FlashBack current dashboard",
          src: "/projects/flashback/current-landing-page.png",
          placeholder: "/projects/flashback/current-dashboard.png"
        },
        {
          device: "phone",
          alt: "FlashBack current landing page",
          src: "/projects/flashback/mobile-landing-page.jpg",
          placeholder: "/projects/flashback/mobile-landing-page.png"
        }
      ]
    },
    media: [
      {
        type: "video",
        src: "/projects/flashback/full-project-demo.mp4",
        alt: "FlashBack project walkthrough",
        title: "Project walkthrough",
        caption: "A walkthrough of FlashBack and its study experience.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/flashback/current-landing-page.png",
        alt: "FlashBack current landing page",
        title: "Current rebuild",
        caption: "The redesigned landing experience from the modern rebuild.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/flashback/current-dashboard.png",
        alt: "FlashBack current dashboard",
        title: "Dashboard",
        caption: "The current responsive workspace for organizing study material.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/flashback/original-decks.png",
        alt: "FlashBack original decks interface",
        title: "Original deck interface",
        caption: "A look at the functional React-era implementation before the rebuild.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/flashback/original-study-mode.png",
        alt: "FlashBack original study mode",
        title: "Original study mode",
        caption: "The earlier study experience that established the project's functional foundation.",
        orientation: "landscape",
        device: "browser"
      }
    ],
    highlights: [
      "Built the original functional version with a React client, Express API, MySQL data model, and authentication workflows.",
      "Reworked the project around Next.js App Router, TypeScript, Supabase-backed sessions, and authenticated folder and deck APIs.",
      "Designed a more polished responsive interface with animated tabs, cards, onboarding screens, and loading and empty states."
    ],
    links: [
      { label: "View current repository", href: "https://github.com/exzestential-crisis/FlashBack", kind: "repository" },
      { label: "Open live rebuild", href: "https://studyflashback.vercel.app/", kind: "live-demo" },
      { label: "View original prototype", href: "https://github.com/exzestential-crisis/FlashBack-prototype", kind: "repository" }
    ],
    implementedFeatures: [
      "Public landing, login, signup, verification, and multi-step onboarding interfaces.",
      "Supabase session handling and authenticated user, folder, and deck API workflows.",
      "Responsive dashboard navigation, animated tabs, folder and deck cards, modals, and empty states."
    ],
    comingSoonFeatures: [
      "User progress tracking.",
      "A spaced-repetition scheduling engine.",
      "Completion of the study experience and Pomodoro timer pages."
    ],
    evolution: [
      {
        stage: "01",
        title: "Functional full-stack prototype",
        description: "The original academic implementation paired a React interface with an Express server and MySQL database. It established authentication plus the folder, deck, card, and study foundations that the later rebuild carries forward.",
        tags: ["React", "Express", "MySQL", "JWT"],
        status: "Original"
      },
      {
        stage: "02",
        title: "Next.js migration iteration",
        description: "FlashbackPrivateUnfinished records an intermediate development pass: the project moved toward Next.js, TypeScript, Supabase, Tailwind CSS, and a broader application shell. It is part of the development history, not a separate portfolio project.",
        tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
        status: "Intermediate"
      },
      {
        stage: "03",
        title: "Modern interface rebuild",
        description: "The current FlashBack repository rebuilds the experience with Next.js App Router and TypeScript, a more polished responsive layout, and Framer Motion and Lottie animation. Core surfaces and folder/deck workflows exist, but the rebuild remains in active development.",
        tags: ["Next.js 15", "TypeScript", "Supabase", "Framer Motion"],
        status: "Current"
      }
    ],
    caseStudy: {
      overview: "FlashBack is best understood as one project developing across multiple codebases. The original repository proves the full-stack concept with a working React, Express, and MySQL architecture. The current repository revisits that foundation with a modern Next.js and TypeScript stack and substantially more considered interface design, while leaving some study functionality on the roadmap.",
      architecture: "The current rebuild uses Next.js App Router for public, authenticated dashboard, file-browser, and study routes. Supabase provides authentication and session handling, while server-side queries and authenticated route handlers support user, folder, and deck data. Zustand stores organize client state, and Tailwind CSS, Framer Motion, and Lottie support the responsive animated interface.",
      challenges: [
        "Migrating a conventional React client and Express API into an App Router structure with server-aware authentication and route handlers.",
        "Separating the working foundations from roadmap items so unfinished study, progress, and scheduling features are not presented as complete.",
        "Improving responsive navigation, content states, and motion while continuing to rebuild the underlying application workflows."
      ]
    },
  },
  {
    slug: "unidoc",
    title: "UniDoc",
    category: "Healthcare · Appointment Scheduling",
    summary:
      "A responsive healthcare appointment scheduling demo for discovering doctors, reviewing profiles, and managing mock bookings through an accessible patient-focused interface.",
    description:
      "UniDoc is a demonstration project for exploring patient-focused doctor discovery and appointment scheduling. It uses mock doctor, patient, and appointment data and is not connected to a real hospital or healthcare provider.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    featured: true,
    projectType: "software",
    section: "software",
    accent: "UD",
    status: "prototype",
    statusLabel: "Demonstration Project · Mock Data Only",
    showcase: {
      headline: "Booking care, without the maze.",
      description: "A responsive demonstration of doctor discovery, profile review, and mock appointment management through a patient-focused interface.",
      backgroundLabel: "Discover · book · manage",
      visuals: [
        {
          device: "phone",
          alt: "UniDoc doctor profile interface",
          src: "/projects/unidoc/doctor-discovery.jpg",
          placeholder: "/projects/unidoc/doctor-profile.jpg"
        }
      ]
    },
    media: [
      {
        type: "image",
        src: "/projects/unidoc/doctor-discovery.jpg",
        alt: "UniDoc doctor discovery interface",
        title: "Doctor discovery",
        caption: "Browse and compare mock healthcare providers through the patient-focused discovery flow.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/unidoc/search-filters.jpg",
        alt: "UniDoc doctor search filters",
        title: "Search filters",
        caption: "Filter mock doctors by relevant discovery criteria.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/unidoc/doctor-profile.jpg",
        alt: "UniDoc doctor profile",
        title: "Doctor profiles",
        caption: "Review provider information, services, and appointment availability.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/unidoc/booking-time.jpg",
        alt: "UniDoc appointment time selection",
        title: "Choose a time",
        caption: "Select an available mock appointment slot.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/unidoc/booking-concern.jpg",
        alt: "UniDoc booking concern form",
        title: "Booking details",
        caption: "Provide the information needed to complete the demonstration booking flow.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/unidoc/appointments.jpg",
        alt: "UniDoc appointments interface",
        title: "Appointment management",
        caption: "Review and manage upcoming and past mock appointments.",
        orientation: "portrait",
        device: "phone"
      }
    ],
    highlights: [
      "Searches and filters mock doctors by specialty, experience, rating, gender, language, verification, and availability.",
      "Presents doctor profiles, services, hospitals, and available appointment slots in a responsive discovery flow.",
      "Supports demonstration booking, rescheduling, cancellation, and upcoming or past appointment views for signed-in mock patients."
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/exzestential-crisis/UniDoc", kind: "repository" }
    ],
    caseStudy: {
      overview:
        "UniDoc is a responsive healthcare appointment scheduling demo that explores how patients can discover doctors, review profile and service information, select an available slot, and manage appointments in one interface. All doctor, patient, hospital, service, slot, and appointment records used by the project are mock data; UniDoc is intended to demonstrate product, interface, and full-stack development rather than operate as a production medical platform.",
      architecture:
        "The application uses the Next.js App Router for public, authentication, doctor discovery, booking, profile, and appointment routes. Server route handlers validate requests and use Supabase clients to query and update PostgreSQL-backed tables for mock profiles, doctors, services, slots, and appointments. Supabase authentication and middleware protect patient-specific workflows, while reusable React components and Tailwind CSS build the responsive interface.",
      challenges: [],
      sections: [
        {
          label: "Problem",
          title: "Making appointment discovery easier to follow",
          body:
            "Finding a suitable doctor can involve comparing specialties, experience, availability, services, and profile details across disconnected screens. The demo frames that coordination problem as a clear patient journey without claiming to solve clinical decision-making or connect to real healthcare systems."
        },
        {
          label: "Solution",
          title: "A focused discovery-to-booking flow",
          body:
            "UniDoc brings doctor search, detailed profiles, available slots, mock booking, and appointment management into a single responsive web experience. Authentication and patient-profile flows provide context for the demo while keeping all scheduling activity fictional."
        },
        {
          label: "Key features",
          title: "Verified scheduling and discovery workflows",
          items: [
            "Doctor search with filters for specialty, experience, rating, gender, language, verification, and appointment availability.",
            "Doctor profile views with specialties, hospital associations, services, and available appointment slots.",
            "Supabase-based signup, login, email confirmation, patient profile completion, and session-aware navigation.",
            "Mock appointment booking with slot selection, service choice, appointment type, and concern details.",
            "Upcoming and past appointment views with detail, rescheduling, and cancellation actions.",
            "Loading skeletons, empty states, error states, form labels, and responsive layouts across core flows."
          ]
        },
        {
          label: "Technology stack",
          title: "A typed Next.js and Supabase stack",
          items: [
            "Next.js App Router and React for routes, layouts, server endpoints, and interface components.",
            "TypeScript for typed application code and domain models.",
            "Supabase for authentication, session handling, and database access.",
            "PostgreSQL as the relational data layer accessed through Supabase and PostgreSQL tooling.",
            "Tailwind CSS for responsive layout and component styling."
          ]
        },
        {
          label: "Design focus",
          title: "Patient-focused clarity across screen sizes",
          body:
            "The interface emphasizes readable doctor information, progressive appointment steps, visible status feedback, and responsive navigation. Labeled controls, loading placeholders, error messaging, and empty states help make the demonstration flows easier to understand and navigate."
        },
        {
          label: "SDG alignment",
          title: "SDG 3: Good Health and Well-Being",
          body:
            "UniDoc aligns conceptually with SDG 3 by exploring how digital interfaces can make healthcare-provider discovery and appointment organization more approachable. This is a design and software demonstration only; it has no real hospital integration, clinical validation, or real patient usage."
        },
        {
          label: "What the project demonstrates",
          title: "End-to-end product implementation",
          body:
            "The project demonstrates responsive interface design, authenticated Next.js application flows, reusable React components, request validation, relational data access through Supabase, and coordinated mock scheduling workflows spanning search, profiles, booking, and appointment management."
        },
        {
          label: "Project status",
          title: "Demonstration project using mock data",
          body:
            "UniDoc is a demo built with mock doctor, patient, and appointment data. It is not a production deployment for a healthcare provider and does not include real hospital integration, clinical validation, payment integration, real patient use, production adoption, or reported usage metrics."
        }
      ]
    },
  },
  {
    slug: "bohol-vintage-cars",
    title: "Bohol Vintage Cars",
    category: "Client Demo · Vintage Car Rental",
    summary:
      "A client-facing demonstration of a vintage car rental and operations platform being developed for Bohol Vintage Cars.",
    description:
      "Bohol Vintage Cars is a demonstration web application developed around the workflows of Bohol Vintage Cars, an exotic and vintage car rental business in Baclayon, Bohol. The demo explores the planned customer booking experience and administrative operations, including vehicle discovery, rental requests, fleet management, maintenance tasks, financial views, and historical analytics. It represents the current design and development direction of the system; the production system intended for actual business operations is still under development.",
    tags: ["React", "React Router", "Leaflet", "JavaScript", "CSS", "Mock Data"],
    featured: true,
    projectType: "software",
    section: "software",
    accent: "BV",
    status: "prototype",
    statusLabel: "Client Demo · Production System In Development",
    showcase: {
      headline: "Vintage cars, modern operations.",
      description:
        "A demonstration of the planned Bohol Vintage Cars digital experience, connecting customer-facing vehicle discovery and booking with administrative fleet and rental management.",
      backgroundLabel: "Discover · book · manage",
      visuals: [
        {
          device: "browser",
          alt: "Bohol Vintage Cars customer-facing homepage with a vintage vehicle hero",
          src: "/projects/bohol-vintage-cars/customer-home-vintage-hero.jpg",
          placeholder: "/projects/bohol-vintage-cars/customer-home-vintage-hero.jpg"
        },
        {
          device: "browser",
          alt: "Bohol Vintage Cars administrative dashboard overview",
          src: "/projects/bohol-vintage-cars/admin-dashboard-overview.jpg",
          placeholder: "/projects/bohol-vintage-cars/admin-dashboard-overview.jpg"
        }
      ]
    },
    media: [
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/customer-home-vintage-hero.jpg",
        alt: "Bohol Vintage Cars customer homepage featuring a vintage vehicle",
        title: "Customer landing experience",
        caption: "The public-facing demo introduces the rental experience through a visual, story-led vintage car presentation.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/customer-featured-vintage-cars.jpg",
        alt: "Bohol Vintage Cars featured vintage vehicle cards",
        title: "Featured fleet",
        caption: "Customers can browse featured vintage vehicles and move toward the rental flow from the public site.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/customer-rental-services.jpg",
        alt: "Bohol Vintage Cars rental services section",
        title: "Rental services",
        caption: "The demo presents different rental use cases and service options before guiding customers into booking.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/customer-booking-process.jpg",
        alt: "Bohol Vintage Cars booking process overview",
        title: "Booking process",
        caption: "A visible step-by-step process explains how a rental request progresses from choosing a service through confirmation.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/booking-rental-purpose.jpg",
        alt: "Bohol Vintage Cars booking flow asking the purpose of the rental",
        title: "Rental purpose",
        caption: "The booking flow adapts around the customer's intended use, such as weddings, events, or photoshoots.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/booking-date-selection.jpg",
        alt: "Bohol Vintage Cars rental date selection calendar",
        title: "Date selection",
        caption: "Customers select the intended rental date within the guided booking workflow.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/booking-car-selection.jpg",
        alt: "Bohol Vintage Cars vintage car selection step",
        title: "Choose a vehicle",
        caption: "The booking flow presents available vintage cars as selectable options before route and request details.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/booking-wedding-route.jpg",
        alt: "Bohol Vintage Cars wedding route planning screen with a map",
        title: "Route planning",
        caption: "Leaflet-backed mapping supports route-oriented booking details for rental scenarios that depend on pickup and destination planning.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/booking-request-confirmation.jpg",
        alt: "Bohol Vintage Cars booking request confirmation screen",
        title: "Request confirmation",
        caption: "The demo closes the customer workflow with a clear request-submission state and next-step guidance.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/customer-stories-grid.jpg",
        alt: "Bohol Vintage Cars customer stories grid",
        title: "Customer stories",
        caption: "Story content gives the rental experience a more editorial, occasion-focused presentation.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/story-wedding-arrival.jpg",
        alt: "Bohol Vintage Cars wedding story article",
        title: "Story detail",
        caption: "Individual story pages expand the public website beyond fleet browsing into real-world rental inspiration.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/admin-dashboard-overview.jpg",
        alt: "Bohol Vintage Cars administrative dashboard",
        title: "Operations dashboard",
        caption: "The admin dashboard summarizes booking requests, fleet activity, revenue indicators, and daily tasks.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/admin-booking-requests.jpg",
        alt: "Bohol Vintage Cars administrative booking request management screen",
        title: "Booking requests",
        caption: "Administrators can review rental requests and their statuses from a dedicated operational view.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/admin-fleet-management.jpg",
        alt: "Bohol Vintage Cars fleet management dashboard",
        title: "Fleet management",
        caption: "The fleet area organizes vehicle availability and individual car records for administrative use.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/admin-tasks-maintenance.jpg",
        alt: "Bohol Vintage Cars task and maintenance management screen",
        title: "Tasks and maintenance",
        caption: "Daily operational and vehicle-maintenance tasks are surfaced as an actionable admin workflow.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/admin-financials.jpg",
        alt: "Bohol Vintage Cars financial dashboard",
        title: "Financial overview",
        caption: "The demo explores revenue summaries, monthly trends, and breakdowns as part of the planned administrative system.",
        orientation: "landscape",
        device: "browser"
      },
      {
        type: "image",
        src: "/projects/bohol-vintage-cars/admin-analytics-overview.jpg",
        alt: "Bohol Vintage Cars analytics dashboard",
        title: "Historical analytics",
        caption: "Booking demand, lead time, utilization, and booking-type trends are presented as operational decision-support views.",
        orientation: "landscape",
        device: "browser"
      }
    ],
    highlights: [
      "Designed a customer-facing flow for discovering vintage vehicles and progressing through a structured rental request.",
      "Built administrative demo workflows for booking requests, fleet records, vehicle management, maintenance tasks, financial views, and analytics.",
      "Used map-based route planning for booking scenarios where pickup, ceremony, event, or destination locations matter.",
      "Structured the demo around the workflows of an existing Bohol-based vintage and exotic car rental business while keeping it clearly separate from the production system still under development."
    ],
    links: [
      {
        label: "View demo repository",
        href: "https://github.com/exzestential-crisis/bohol-vintage-cars",
        kind: "repository"
      }
    ],
    caseStudy: {
      overview:
        "This portfolio entry presents the current client demonstration for Bohol Vintage Cars. It explores the proposed customer and administrative experience for the rental business, but it is not the live production platform used for actual operations. The production system remains under development.",
      architecture:
        "The current demo is a React single-page application using React Router to separate the public homepage, guided booking flow, story pages, and an administrative area. The admin side includes dedicated routes for the dashboard, booking requests and details, fleet and vehicle records, tasks and maintenance, financials, and analytics. Leaflet supports route-oriented mapping in the booking experience, while the demonstration currently relies on in-repository mock and sample data modules for fleet, bookings, tasks, financials, analytics, and stories.",
      challenges: [
        "Designing one product around two substantially different experiences: customers requesting rentals and administrators coordinating the business behind those rentals.",
        "Turning vintage vehicles into managed operational assets with availability, booking context, maintenance needs, and vehicle-specific records.",
        "Creating a booking flow flexible enough to represent different rental purposes, dates, vehicle choices, and route requirements without overwhelming the customer.",
        "Keeping the client demonstration visually convincing and operationally detailed while clearly separating it from the production system that is still being developed."
      ],
      sections: [
        {
          label: "Project context",
          title: "Designed around a real rental business",
          body:
            "The demonstration is based on Bohol Vintage Cars, an exotic and vintage car rental business in Baclayon, Bohol. The project translates the business's public rental experience and internal operational needs into a proposed digital platform."
        },
        {
          label: "Customer experience",
          title: "From discovering a car to submitting a request",
          body:
            "The customer-facing demo combines visual fleet discovery, service information, rental stories, and a guided booking workflow covering rental purpose, dates, car selection, route planning, and request confirmation."
        },
        {
          label: "Administrative experience",
          title: "Managing the work behind each rental",
          body:
            "The administrative demo expands into booking-request review, fleet management, individual vehicle records, recurring tasks and maintenance, financial summaries, and historical analytics for business operations."
        },
        {
          label: "Project status",
          title: "A client demo preceding the production system",
          body:
            "The version shown in this portfolio is a demonstration of the intended product direction and workflows. It is not the live operational platform currently used by Bohol Vintage Cars. The production system intended for real-world business use is still under development."
        }
      ]
    }
  },
  {
    slug: "flashwordle",
    title: "FlashWordle",
    category: "Word Game · Web Application",
    summary: "A Wordle-style guessing game with authenticated play, persistent scores, daily and random words, and live leaderboards.",
    description:
      "FlashWordle is a browser-based five-letter word game. Players sign in with GitHub or as a named guest, make up to six validated guesses, earn points for solved words, and compare persistent scores through a live leaderboard.",
    tags: ["Next.js", "TypeScript", "React", "Firebase Auth", "Cloud Firestore", "Tailwind CSS"],
    featured: false,
    projectType: "software",
    section: "smaller",
    accent: "FW",
    highlights: [
      "Supports physical and on-screen keyboard input, six-attempt word validation, and position-aware letter feedback.",
      "Provides GitHub sign-in and named anonymous guest sessions through Firebase Authentication.",
      "Stores scores and played words in Cloud Firestore and updates ranked leaderboards in real time."
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/exzestential-crisis/FlashWordle", kind: "repository" }
    ],
    caseStudy: {
      overview:
        "The project adapts the familiar five-letter guessing loop into an authenticated web game. It validates guesses against bundled word lists, offers a daily word or an unplayed random word, calculates a score from the number of attempts, and displays win or loss results with leaderboard data.",
      architecture:
        "A Next.js App Router application renders client-side React game components written in TypeScript. Bundled JSON word lists drive validation and word selection, while Firebase Authentication handles GitHub and anonymous sessions and Cloud Firestore stores player scores and played-word history. Firestore snapshot listeners keep leaderboard results current.",
      challenges: []
    }
  },
  {
    slug: "hulam-basa",
    title: "Hulam-Basa",
    category: "Library Management · Console Application",
    summary: "A role-based C library management system for maintaining books and handling member borrowing workflows.",
    description:
      "Hulam-Basa is a Windows-oriented console library management project with separate librarian and member menus. It manages an in-memory catalog, user logins, borrowing records, due dates, searches, and book return workflows.",
    tags: ["C", "Standard C Library", "Console UI", "In-Memory Data"],
    featured: false,
    projectType: "collaboration",
    section: "smaller",
    accent: "HB",
    contributionLabel: "Collaborative Coursework",
    highlights: [
      "Separates librarian catalog controls from member borrowing and history menus after credential-based login.",
      "Supports adding, listing, searching, updating, and removing books by fields including title, author, and ISBN.",
      "Tracks borrowing records and due dates in fixed-size in-memory structures, including overdue-book checks and returns."
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/exzestential-crisis/hulam-basa", kind: "repository" }
    ],
    caseStudy: {
      overview:
        "The program models a small library workflow in a single C console application. Librarians can maintain and search the catalog or review overdue books, while members can browse, search, borrow, return, and review borrowing history. The repository source identifies multiple contributors, so the entry is presented as collaborative coursework.",
      architecture:
        "The application uses C structures for books, users, and borrowing records, stored in fixed-size arrays for the lifetime of the process. A login flow dispatches users to role-specific menu loops, and procedural functions perform catalog searches and mutations, borrowing operations, returns, history lookup, and overdue-date checks. No database or file persistence is implemented.",
      challenges: []
    }
  },
  {
    slug: "budget-tracker",
    title: "Budget Tracker Java",
    category: "Expense Tracking · Desktop Application",
    summary: "A Java Swing desktop app for managing accounts, expense categories, balances, and transaction history.",
    description:
      "Budget Tracker Java is an in-memory desktop expense tracker. Users can create accounts, manage icon-backed categories, record categorized expenses against an account balance, and review the resulting transaction history.",
    tags: ["Java", "Swing", "AWT", "Object-Oriented Design", "In-Memory Data"],
    featured: false,
    projectType: "software",
    section: "smaller",
    accent: "BT",
    highlights: [
      "Adds and removes accounts while displaying their current balances in a desktop table.",
      "Provides predefined icon-backed expense categories and allows categories to be added or removed.",
      "Records categorized expenses, rejects amounts above the selected account balance, deducts accepted amounts, and updates transaction history."
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/exzestential-crisis/Budget-Tracker-Java", kind: "repository" }
    ],
    caseStudy: {
      overview:
        "The application demonstrates a compact desktop expense workflow: create an account with an opening balance, choose or add a spending category, record an expense, and review the updated transaction list. Repository image assets are category and interface icons rather than portfolio screenshots, so none are presented as screenshots here.",
      architecture:
        "A Java Swing JFrame hosts tabbed category, account, and transaction panels. Plain model classes represent Account, Category, and Transaction records, while shared ArrayLists hold application state in memory and are passed into the panels. Swing event listeners mutate those collections and refresh the corresponding table or category grid; the repository does not implement persistent storage.",
      challenges: []
    }
  },
];

export const designWork = [
  {
  title: "Alera Caregiver Dashboard",
  type: "Healthcare UI study",
  note: "Caregiver dashboard, patient views, alert states, vitals, reminders, and monitoring workflows designed for the Alera capstone.",
  image: "/design/alera.jpg",
  prototypeUrl: "https://www.figma.com/design/biePwqVocjqt927LqrXMS2/Alera---Digital-Health-Monitor?node-id=34-212&t=oLkON4Fnd4gmJyEA-0"
},
{
  title: "FitFusion",
  type: "Fitness UI study",
  note: "A fitness-focused interface exploration designed in Figma, covering workout and wellness-oriented user flows.",
  image: "/design/fitfusion.jpeg",
  prototypeUrl:
    "https://www.figma.com/design/CbyaGI7adPpd6YJ3mpZJhm/FITFUSION?node-id=0-1&p=f&t=EUfciYi9AJbR8Wht-0"
},  { title: "Design Systems", type: "Components", note: "Show typography, spacing, buttons, inputs, cards, and reusable patterns.", image: "/design/design-system.png", prototypeUrl: "" }
];