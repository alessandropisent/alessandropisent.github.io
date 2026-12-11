# alessandropisent.github.io

Personal website of Alessandro Pisent, PhD student in Brain, Mind and Computer Science (BMCS) at the University of Padua, SPRITZ group.

Live site: https://alessandropisent.github.io/

## Stack
[Astro](https://astro.build), static output, deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

## Run locally
```
npm ci
npm run dev      # http://localhost:4321/
npm run build    # output in dist/
```

## Content
- `src/data/profile.json`: bio, links, interests
- `src/data/publications.bib`: publications
- `src/data/site.json`: which sections are shown
- `public/cv.pdf`: CV

This repository is generated from a private source repository, so edits made here are overwritten. The LaTeX source of the CV is not included.
