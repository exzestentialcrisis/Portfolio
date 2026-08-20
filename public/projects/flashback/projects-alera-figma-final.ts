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
          alt: "Alera caregiver dashboard designed in Figma",
          src: "/projects/alera/dashboard.png",
          placeholder: "/projects/alera/dashboard.png"
        },
        {
          device: "watch",
          alt: "Expected Alera smartwatch companion interface screenshot",
          placeholder: "/projects/alera/smartwatch-companion.png"
        }
      ]
    },
    media: [
      {
        type: "video",
        alt: "Alera product demo video",
        title: "Product demo",
        orientation: "landscape",
        device: "none",
        placeholder: "/projects/alera/demo.mp4"
      },
      {
        type: "image",
        src: "/projects/alera/dashboard.png",
        alt: "Alera caregiver dashboard showing patient status, vitals, alerts, insights, and reminders",
        title: "Caregiver dashboard",
        caption: "The primary caregiver view brings patient status, quick actions, health signals, active alerts, insights, and reminders into one screen.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/people.png",
        alt: "Alera people screen showing monitored patients",
        title: "People",
        caption: "A focused patient list for moving between people under a caregiver's monitoring and care.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/alerts.png",
        alt: "Alera alerts screen showing active and historical health alerts",
        title: "Alert feed",
        caption: "Active and historical alerts are organized for quick review, filtering, and follow-up.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/alert-detail.png",
        alt: "Alera alert detail screen showing reading, threshold, duration, context, and response actions",
        title: "Alert context",
        caption: "A detailed alert view surfaces the triggering reading, threshold, duration, device context, timeline, notes, and caregiver response actions.",
        orientation: "portrait",
        device: "phone"
      },
      {
        type: "image",
        src: "/projects/alera/patient-detail.png",
        alt: "Alera patient detail screen showing status, devices, alerts, vitals, and reminders",
        title: "Patient overview",
        caption: "A deeper patient view combines care status, monitoring devices, health alerts, vitals, and reminders in one place.",
        orientation: "portrait",
        device: "phone"
      }
    ],
    links: [
      {
        label: "Explore Figma prototype",
        href: "https://www.figma.com/design/biePwqVocjqt927LqrXMS2/Alera---Digital-Health-Monitor?node-id=34-212",
        kind: "other"
      }
    ],
    relatedProject: {
      slug: "pulsepal",
      label: "Evolved from PulsePal",
      description: "PulsePal was the earlier competition-stage prototype whose core healthcare concept evolved into Alera as a capstone software product."
    },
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
    awardLabels: ["🏆 Ai.DEAS FOR IMPACT CHAMPION", "4TH PLACE — 2024 PSC 9 REGION VII"],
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
    type: "Healthcare dashboard · Figma",
    note: "A caregiver-first dashboard combining patient status, vitals, active alerts, insights, quick actions, and reminders.",
    image: "/projects/alera/dashboard.png",
    prototypeUrl: "https://www.figma.com/design/biePwqVocjqt927LqrXMS2/Alera---Digital-Health-Monitor?node-id=34-339"
  },
  {
    title: "Alera Alert Experience",
    type: "Health alert workflow · Figma",
    note: "Alert feed and detail states designed to surface severity, readings, thresholds, duration, context, history, and caregiver actions.",
    image: "/projects/alera/alert-detail.png",
    prototypeUrl: "https://www.figma.com/design/biePwqVocjqt927LqrXMS2/Alera---Digital-Health-Monitor?node-id=632-1345"
  },
  {
    title: "Alera Patient Overview",
    type: "Patient monitoring UI · Figma",
    note: "A detailed patient view connecting care status, monitoring devices, alerts, vitals, and reminders.",
    image: "/projects/alera/patient-detail.png",
    prototypeUrl: "https://www.figma.com/design/biePwqVocjqt927LqrXMS2/Alera---Digital-Health-Monitor?node-id=489-1444"
  }
];
