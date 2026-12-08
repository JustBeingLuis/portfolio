# Luis Toscano-Palomino — Terminal Portfolio Interface

**Live Deployment:** [https://justbeingluis.github.io/portfolio/](https://justbeingluis.github.io/portfolio/)

## Overview
Interactive developer and researcher portfolio built around a unified terminal-emulator interface. Instead of vertical scrolling, visitors navigate across six structured views (`Home`, `About`, `Publications`, `Skills`, `Projects`, and `Contact`) via tabs, terminal CTA actions, or a global Command Palette (`Ctrl+K` / `⌘K`).

## Key Features
- **Unified Terminal Shell:** Fixed-viewport interactive window (`TerminalShell`) with animated command prompts and ambient gradient/grid backgrounds.
- **Academic Publications Showcase:** Dedicated view featuring peer-reviewed IEEE conference papers (ICIP 2026, XXV STSIVA 2025) and arXiv preprints with direct DOI, arXiv, and repository links.
- **Curated Multi-Language Projects:** Combines automated GitHub REST API metadata (`gitFetch.py` + `data/repos.json`) with curated descriptions in English, Spanish, and French, plus links to source code, backend APIs, live demos, and published papers.
- **Command Palette (`Ctrl+K` / `⌘K`):** Rapid keyboard-driven navigation, theme switching, language switching, and language-aware PDF CV download (`ES` downloads Spanish CV; `EN`/`FR` downloads English CV).
- **Full Internationalization (`i18n`):** Complete support for English (`en`), Spanish (`es`), and French (`fr`) with automatic `<html lang>` synchronization.

## Tech Stack
- **Core Framework:** React 19
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS v4 (CSS custom properties for light/dark themes)
- **Animations:** Motion (`motion/react` v12)
- **Routing:** React Router DOM v7 (`basename` configured for GitHub Pages `/portfolio/`)
- **Internationalization:** `i18next` & `react-i18next`
- **Icons:** Lucide React & React Icons
- **CI/CD:** GitHub Actions (`deploy.yml` for GitHub Pages, `repos.yml` for monthly/manual GitHub API sync)

## Local Setup

### Prerequisites
- Node.js (`>= 20.0.0` recommended)
- `npm`

### Commands
1. Move into the web application directory:
   ```bash
   cd portfolio
   ```
2. Install project dependencies from `package-lock.json`:
   ```bash
   npm install
   ```
3. Start the local Vite development server:
   ```bash
   npm run dev
   ```
4. Run ESLint static analysis:
   ```bash
   npm run lint
   ```
5. Generate an optimized production bundle in `dist/`:
   ```bash
   npm run build
   ```

## Repository Structure
- `gitFetch.py`: Python script that fetches curated repository metadata and language breakdowns from the GitHub REST API into `portfolio/data/repos.json`.
- `.github/workflows/`: Automated GitHub Pages deployment (`deploy.yml`) and repository sync (`repos.yml`).
- `portfolio/public/`: Static assets including localized PDF resumes (`CV_Luis_Toscano_ES.pdf`, `CV_Luis_Toscano_EN.pdf`) and site logo.
- `portfolio/data/repos.json`: Synced GitHub repository metadata.
- `portfolio/src/config/`: Centralized profile, publication, and project metadata (`profileData.js`) plus ASCII art (`asciiArt.js`).
- `portfolio/src/locales/`: Synchronized translation dictionaries (`en.json`, `es.json`, `fr.json`).
- `portfolio/src/components/`: UI views and shell modules (`TerminalShell`, `HeroSection`, `AboutMe`, `Publications`, `Skills`, `Projects`, `Contact`, `Terminal`, `Navbar`, `StatusBar`, `BootSequence`).
- `portfolio/src/pages/`: Route views (`Home`, `NotFound`).
