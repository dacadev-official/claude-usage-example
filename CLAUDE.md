# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`beakery-page` is a plain HTML/CSS/JS static website. No JavaScript framework is used.

## Node Version

Managed via **nvm**. Run `nvm use` at the repo root to switch to the correct version (Node 22, defined in `.nvmrc`).

## Package Manager

Use **yarn** for all dependency management.

```bash
yarn install    # install dependencies
yarn dev        # start Vite dev server (serves src/)
yarn build      # production build
yarn preview    # preview the production build
```

## Architecture

All source files live in `src/`:

- `src/index.html` — entry point; Vite serves this directly
- `src/style.css` — global stylesheet (linked from `index.html`)
- `src/main.js` — JS entry, loaded as `type="module"`

No framework, no transpilation. Keep JS vanilla ES modules. Vite handles HMR and bundling.
