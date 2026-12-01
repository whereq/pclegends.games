# AGENTS.md

**The working context for this repository lives outside it**, in
`../pclegends.games-claude/`. Read it before you touch anything:

| File | What it is |
|---|---|
| `../pclegends.games-claude/08-house-rules.md` | **The house rules** — architecture, the two-language convention, the design system, the AdSense setup, the deployment model. Read this first. |
| `../pclegends.games-claude/00-README.md` | The index of the working folder. |

This repository is the **site only** — a Docusaurus app that builds and
deploys itself. It carries no agent notes, no working documents and no
tooling files of its own; everything that is about *working on* the site
rather than *being* the site lives in that folder.

Two things that will bite otherwise:

- **The generator overwrites what it owns.** `src/data/dos-games/`,
  `src/data/dos-games-index.ts`, `src/data/dos-games-stats.ts`,
  `src/data/dos-games-updated.ts` and `src/pages/dos-games/<slug>.tsx` are
  written by `scripts/generate-dos-games.py`. Do not hand-edit them.
- **A release is a deploy.** `bin/release.sh` squashes the branch onto
  `main`, tags it and pushes; the push is what Cloudflare builds. There is no
  separate deploy step.
