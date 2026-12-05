---
sidebar_class_name: sidebar-icon sidebar-icon--dino
---

# Docusaurus Blog

This site is my DevSecOps learning journal: a Docusaurus 3 project based on the
Developer Akademie starter template, turned into a personal blog and knowledge base
with its own "cyber-security" look, a course roadmap on the homepage, and a German translation.

## TOC

- [Docusaurus Blog](#docusaurus-blog)
  - [TOC](#toc)
  - [Quickstart](#quickstart)
  - [Description](#description)
    - [1. Setup and configuration](#1-setup-and-configuration)
    - [2. Content clean-up](#2-content-clean-up)
    - [3. Look and feel](#3-look-and-feel)
    - [4. Homepage](#4-homepage)
    - [5. Sidebar navigation](#5-sidebar-navigation)
    - [6. Logo and favicon](#6-logo-and-favicon)
    - [7. Dark mode](#7-dark-mode)
    - [8. German translation (i18n)](#8-german-translation-i18n)
    - [Lessons learned](#lessons-learned)
  - [Further References](#further-references)

import GithubLinkAdmonition from '@site/src/components/GithubLinkAdmonition';

<GithubLinkAdmonition 
    link="https://github.com/gordter/docusaurus"
    title="Github Tip" 
    type="tip"
>
Checkout this repository to see the code/implementation
</GithubLinkAdmonition>

## Quickstart

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/gordter/docusaurus.git
   cd docusaurus
   npm ci
   ```

2. Create your `.env` from the template and adjust it:

   ```bash
   cp example.env .env
   ```

   `example.env` already contains the values for this repository, including
   `GIT_REPOSITORY_URL` (GitHub and "edit this page" links) and `BLOG_ENABLED=true` (shows the blog).
   It holds no secrets; never commit your `.env`.

3. Start the dev server:

   ```bash
   npm start          # English
   npm run start:de   # German
   ```

   The dev server only serves **one** language at a time. To try the language switcher,
   build and serve the site instead:

   ```bash
   npm run build && npm run serve
   ```

## Description

### 1. Setup and configuration

These are the steps I followed to turn the template into my own site.

**`docusaurus.config.ts`**

1. `title`: **Gorden's DSO Learning Journal / Blog**, so it is clear that this is my learning journal and portfolio.
2. `tagline`: *"Passionate about building secure, efficient, and reliable systems."*
3. `url`: default changed to my GitHub Pages domain, `https://gordter.github.io`; `baseUrl` defaults to `/docusaurus/`.
4. Repository URL: a TypeScript variable reads it from the environment, with a default, in the same way as the existing `blogEnabled` variable:

   ```ts
   const blogEnabled = Boolean(process.env.BLOG_ENABLED === 'true');
   const gitRepoUrl = process.env.GIT_REPOSITORY_URL ?? 'https://github.com/gordter/docusaurus';
   ```

5. `editUrl` of the docs **and** the blog use this variable: `` `${gitRepoUrl}/blob/main` ``.
6. `navbar`: title `Home`, my own logo (`logo.svg` / `logo-dark.svg`) with the alt text `DSO Logo`, and the GitHub item uses `href: gitRepoUrl`.
7. `footer`:
   - **Docs** column: added a **Projects** link to `/docs/projects/overview`.
   - **Community** column removed.
   - **More** column: the GitHub link points to my repository (`gitRepoUrl`), and a **Template** link points to the template repository.
   - `copyright`: *"Copyright © [current year] Gorden · All rights reserved."* followed by *"(extended from the developer-akademie-starter)"*.

**`example.env`**

8. Added `GIT_REPOSITORY_URL=https://github.com/gordter/docusaurus` and `BLOG_ENABLED=true`, and replaced the template's placeholder values (`DEPLOYMENT_URL`, `BASE_URL`, `GITHUB_ORG`, `GITHUB_PROJECT`) with the values of this repository. The CI workflow builds the site from this file (`cp example.env .env`), so these values decide what gets deployed. The file holds no secrets; `.env` itself is ignored by Git.

**`README.md`**

9. Replaced the deployment documentation with a short note: the site is deployed to GitHub Pages by a prepared GitHub Actions workflow whenever a commit is pushed to the main branch. The quickstart and table of contents no longer point to the removed deployment steps.
10. Removed the **Contributing** section.
11. Described every file and folder of the repository, including the new ones (`i18n/`, icons, favicons, `.github/`, `Dockerfile`, `example.env`).

**GitHub settings**

12. *Settings → Pages → Build and deployment*: set **Source** to **GitHub Actions**, so the workflow can publish the site.

**Other changes**

- The Docker image builds with `DEPLOYMENT_URL=https://gordter.github.io`.
- `tsconfig.json`: removed `"ignoreDeprecations": "6.0"`, which broke `npm run typecheck` with *TS5103: Invalid value for '--ignoreDeprecations'*.
- All work happened on the feature branch and is merged into `main` through a pull request.

### 2. Content clean-up

- Removed the template's placeholder blog posts, demo guides and the "Docusaurus Tutorial – 5min" button.
- Own author entry in `blog/authors.yml` with avatar (`static/img/gordter.png`), reduced `tags.yml`.
- The example project became this page (`docs/projects/docusaurus-blog.md`); `vserver-setup.md` documents my first cloud server.
- Unused template images (`docusaurus.png`, `docusaurus-social-card.jpg`, the `undraw_*` illustrations) were removed.

### 3. Look and feel

All global styles live in `src/css/custom.css`.

| Area | What changed |
|---|---|
| Colors | Primary teal `#00d4d5` with violet `#7b5cff` as second accent; near-black background `#070b12` in dark mode |
| Fonts | Inter (text), Space Grotesk (headings), JetBrains Mono (code, navbar, labels), loaded from Google Fonts |
| Background | Grid pattern with soft teal/violet glows on a fixed layer (`body::before`), so it always fills the window |
| Navbar | Translucent "glass" bar with blur and a teal bottom border |
| Buttons | Monospace labels, glow on hover |
| Code blocks | Own Prism themes in `docusaurus.config.ts`: GitHub/Dracula token colors on matching backgrounds (`#eef4f7` / `#0b111b`), styled title bars, red highlight for the `This will error` magic comment |
| Tables | Dark header row with teal monospace headings, subtle stripes, rounded corners |
| Footer | Darker gradient, symmetric gradient line on top, link columns side by side, copyright row below a divider, smaller font |

### 4. Homepage

- **Hero** (`src/pages/index.tsx`, `index.module.css`): dark gradient with a fading grid and scanlines; the title is split into a small `~/GORDEN'S` label and a large gradient headline; the tagline looks like a terminal line (`> …_` with a blinking cursor); neon outline button "To my Projects".
- **Notes & projects** (`src/components/HomepageFeatures`): cards for Linux, Git, Containers, DevOps, the V-Server project and "Security in the Pipeline", each with an icon, a status badge and a link to the notes.
- **Roadmap**: the 12 modules of the 5-month course as cards with duration and status, plus a progress bar that counts the finished required modules.
  - *done*: normal card with a green ✓ badge
  - *in progress*: teal border, filled icon tile, pulsing badge
  - *planned*: greyed out
  - The optional module 12 (Media Law) has a dashed border.
- To update the progress, change `status` in the `CourseSchedule` list in `HomepageFeatures/index.tsx`.
- Icons are own line SVGs in `static/img/features/`. Coloured logos (e.g. Python) are loaded as `<img>` through a small `imgIcon()` helper, because Docusaurus inlines and optimizes SVGs, which can mix up the gradient IDs of several coloured SVGs.

### 5. Sidebar navigation

- Thin teal chevrons as accordion arrows, a highlighted active page and a hover state.
- Icons for categories and pages. They are drawn by CSS as a mask, so they take the text color:

  ```yaml title="_category_.yaml"
  className: sidebar-icon sidebar-icon--git
  ```

  ```md title="Front matter of a doc"
  ---
  sidebar_class_name: sidebar-icon sidebar-icon--dino
  ---
  ```

  Each `sidebar-icon--<name>` class is defined in `custom.css` with the icon as an SVG data URI.

### 6. Logo and favicon

- Logo **"Shield Prompt"**: a shield with a terminal prompt `>_`, for security plus the command line.
- `static/img/logo.svg` (light mode) and `static/img/logo-dark.svg` (dark mode); Docusaurus switches them via `srcDark` in the navbar config.
- Favicon set in `static/img/favicon/`: a filled version of the shield, so it stays readable at 16 px.

### 7. Dark mode

- Dark mode is the default, regardless of the operating system setting:

  ```ts title="docusaurus.config.ts"
  colorMode: {
    defaultMode: 'dark',
    respectPrefersColorScheme: false,
  },
  ```

- The color mode toggle shows the mode you switch **to** (sun in dark mode, moon in light mode), done with a small CSS override.

### 8. German translation (i18n)

- `de` added as a second locale, with a language switcher (`localeDropdown`) in the navbar.
- Translations live in `i18n/de/`:
  - `code.json`: homepage texts (all strings in the React components use `translate()` / `<Translate>`)
  - `docusaurus-theme-classic/navbar.json`, `footer.json`: navbar and footer
  - `docusaurus-plugin-content-docs/current.json`: sidebar labels
  - `docusaurus-plugin-content-docs/current/…`: translated docs (knowledge base and projects)
  - `docusaurus-plugin-content-blog/`, `docusaurus-plugin-content-pages/`: blog post and pages
- Docs without a German file fall back to the English version (e.g. the Docusaurus guides).
- `npm run build` builds both languages; German is served under `/docusaurus/de/`.

### Lessons learned

- **"Page Not Found" on `/de/` in development** is expected: `npm start` serves only one locale. Use `npm run start:de`, or `npm run build && npm run serve`.
- **Infima's `.col` has `width: 100%`.** When restyling the footer columns, reset `width` or they won't sit side by side.
- **Translated docs have their own front matter.** Settings like `sidebar_class_name` must be added to the German copy too.
- **A `background-attachment: fixed` background on `body` is unreliable** (especially on mobile); a fixed pseudo-element behind the page works everywhere.
- **`translate()` needs literal strings** so that `npm run write-translations` can extract them.

## Further References

- [Docusaurus documentation](https://docusaurus.io/docs)
- [Docusaurus i18n tutorial](https://docusaurus.io/docs/i18n/tutorial)
- [Styling and layout in Docusaurus](https://docusaurus.io/docs/styling-layout)
- [Sidebar items and `className`](https://docusaurus.io/docs/sidebar/items)
- [Infima, the CSS framework behind Docusaurus](https://infima.dev/)
- [Developer Akademie starter template](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template)
