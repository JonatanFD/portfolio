# Jonatan Acuña — Portfolio

Personal portfolio of a Software Engineer focused on **DevSecOps** and **cloud-native platforms**.

**Live site:** [jonatanac.vercel.app](https://jonatanac.vercel.app)

![Astro](https://img.shields.io/badge/Astro-6-BC52EE?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

## Overview

A fast, static, single-page portfolio built with Astro and React islands. It covers:

- **About** — professional summary
- **Work Experience** — roles with highlights
- **Education**
- **Projects**
- **Skills** — grouped by Infrastructure, Security, Backend, Frontend and Tools, with brand logos
- **Certificates** — previewable cards linking to each credential

Light and dark themes are supported, with theme-aware logos.

## Tech Stack

| Area        | Technology                                                                 |
| :---------- | :------------------------------------------------------------------------- |
| Framework   | [Astro 6](https://astro.build) with [React 19](https://react.dev) islands  |
| Styling     | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) components |
| Icons       | [Phosphor Icons](https://phosphoricons.com), brand logos from [svgl](https://svgl.app) and [Simple Icons](https://simpleicons.org) |
| Typography  | [Inter](https://rsms.me/inter/) via Fontsource                             |
| Tooling     | Node.js 22, pnpm, [mise](https://mise.jdx.dev)                             |
| Hosting     | [Vercel](https://vercel.com)                                               |

## Getting Started

### Prerequisites

- Node.js **22.12** or newer
- pnpm

With [mise](https://mise.jdx.dev), both can be set up for the project in one step:

```sh
mise use node@22 pnpm@latest
```

### Run locally

```sh
pnpm install
pnpm dev
```

The site is served at [http://localhost:4321](http://localhost:4321).

### Scripts

| Command        | Description                                  |
| :------------- | :------------------------------------------- |
| `pnpm dev`     | Start the local development server           |
| `pnpm build`   | Build the production site into `./dist/`     |
| `pnpm preview` | Preview the production build locally         |
| `pnpm astro`   | Run Astro CLI commands (e.g. `astro check`)  |

## Project Structure

```text
/
├── public/
│   ├── certificates/        # Certificate previews and documents
│   ├── companies/           # Company logos
│   ├── education/           # Institution logos
│   └── projects/            # Project screenshots
├── src/
│   ├── components/
│   │   ├── sections/        # Page sections (hero, about, experience, skills…)
│   │   └── ui/              # shadcn/ui primitives and brand SVG components
│   ├── lib/                 # Shared utilities
│   ├── pages/               # Routes (index and project pages)
│   └── styles/              # Global styles and theme tokens
├── astro.config.mjs
└── components.json          # shadcn/ui and svgl registry configuration
```

## Updating Content

Each section keeps its data at the top of its own file in `src/components/sections/`:

| Content          | File                     |
| :--------------- | :----------------------- |
| Work experience  | `work-experience.astro`  |
| Education        | `education.astro`        |
| Projects         | `projects.astro`         |
| Certificates     | `certificates.astro`     |
| Skills           | `../skills-list.tsx`     |

Static assets (logos, screenshots, certificates) go in the matching folder under `public/`.

### Adding a brand logo

Logos are available through the [svgl](https://svgl.app) shadcn registry configured in `components.json`:

```sh
pnpm exec shadcn add @svgl/<name>
```

This generates a React component in `src/components/ui/svgs/` that can be used in `skills-list.tsx`.

## Deployment

The site is deployed on Vercel through its Git integration:

| Branch     | Environment                     |
| :--------- | :------------------------------ |
| `main`     | Production                      |
| `develop`  | Preview                         |
| other      | Preview (per pull request)      |

Changes are developed on feature branches, merged into `develop` and then promoted to `main` through a pull request.

## Contact

- LinkedIn: [jonatanacunacor](https://www.linkedin.com/in/jonatanacunacor/)
- GitHub: [JonatanFD](https://github.com/JonatanFD)
