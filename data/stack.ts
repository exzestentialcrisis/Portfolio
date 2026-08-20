export type StackItem = {
  name: string;
  iconKey: string;
  status?: "used" | "exploring";
};

export type StackGroup = {
  key: string;
  label: string;
  items: StackItem[];
};

export const stackGroups: StackGroup[] = [
  {
    key: "languages",
    label: "Languages",
    items: [
      { name: "TypeScript", iconKey: "typescript", status: "used" },
      { name: "JavaScript", iconKey: "javascript", status: "used" },
      { name: "Python", iconKey: "python", status: "used" },
      { name: "SQL", iconKey: "sql", status: "used" },
      { name: "Java", iconKey: "java", status: "used" },
      { name: "Dart", iconKey: "dart", status: "used" },
      { name: "PHP", iconKey: "php", status: "used" },
    ],
  },
  {
    key: "frontendAndMobile",
    label: "Frontend and Mobile",
    items: [
      { name: "Next.js", iconKey: "nextjs", status: "used" },
      { name: "React", iconKey: "react", status: "used" },
      { name: "Flutter", iconKey: "flutter", status: "used" },
      { name: "Tailwind CSS", iconKey: "tailwind", status: "used" },
      { name: "SCSS", iconKey: "sass", status: "used" },
      { name: "Bootstrap", iconKey: "bootstrap", status: "used" },
    ],
  },
  {
    key: "backendAndApis",
    label: "Backend and APIs",
    items: [
      { name: "FastAPI", iconKey: "fastapi", status: "used" },
      { name: "Node.js", iconKey: "nodejs", status: "used" },
      { name: "Express.js", iconKey: "express", status: "used" },
      { name: "Next.js Route Handlers", iconKey: "route", status: "used" },
      { name: "REST APIs", iconKey: "api", status: "used" },
    ],
  },
  {
    key: "databasesAndServices",
    label: "Databases and Services",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql", status: "used" },
      { name: "MySQL / MariaDB", iconKey: "mysql", status: "used" },
      { name: "Supabase", iconKey: "supabase", status: "used" },
      { name: "Firebase", iconKey: "firebase", status: "used" },
      { name: "Drizzle ORM", iconKey: "drizzle", status: "used" },
    ],
  },
  {
    key: "designAndDevelopmentTools",
    label: "Design and Development Tools",
    items: [
      { name: "Figma", iconKey: "figma", status: "used" },
      { name: "Git", iconKey: "git", status: "used" },
      { name: "GitHub", iconKey: "github", status: "used" },
      { name: "VS Code", iconKey: "vscode", status: "used" },
      { name: "Fedora Linux", iconKey: "fedora", status: "used" },
    ],
  },
  {
    key: "currentlyExploring",
    label: "Currently Exploring",
    items: [
      { name: "Health Connect", iconKey: "health", status: "exploring" },
      { name: "Samsung Health Sensor SDK", iconKey: "sensor", status: "exploring" },
      { name: "Wearable-data integration", iconKey: "wearable", status: "exploring" },
      { name: "Docker", iconKey: "docker", status: "exploring" },
      { name: "AI-assisted rule and decision systems", iconKey: "aiRules", status: "exploring" },
    ],
  },
];
