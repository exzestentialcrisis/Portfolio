# Aki Portfolio Template

A dark, responsive Next.js portfolio template with featured project case-study pages, smaller projects, and a dedicated Figma/UI section.

## Start locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## First edits

1. Edit project information in `data/projects.ts`.
2. Replace placeholder email, GitHub, and LinkedIn links in `app/page.tsx`.
3. Add `public/resume.pdf`.
4. Replace visual placeholders with screenshots.
5. Update metadata in `app/layout.tsx`.

## Suggested Codex tasks

```text
Read AGENTS.md and inspect the project. Replace the Minnano placeholder using the repository's README and source files. Do not invent details. Add its actual stack, problem, my role, key features, and three case-study highlights. Then run the build and fix any errors.
```

```text
Add image fields to the project data model and render optimized Next.js Images on project cards and case-study pages. Keep a graceful fallback for projects without screenshots. Preserve the current dark pink visual direction and mobile layout.
```

```text
Audit this portfolio for accessibility and responsive-design issues. Fix semantic HTML, keyboard focus states, contrast, and layouts below 390px wide. Run the build afterward and summarize the changes.
```
