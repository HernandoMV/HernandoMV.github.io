# hernandomv.github.io

Personal website of Hernando Martínez Vergara, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `master`. It shares its design with the [Learning Circuits Lab website](https://learningcircuitslab.github.io).

## Editing

| What | Where |
| --- | --- |
| Publications | `src/data/publications.yaml` |
| CV (positions, grants, talks…) | `src/data/cv.yaml` |
| Highlights on the home page | `src/data/news.yaml` |
| Software page | `src/data/software.yaml` |
| Profile links and email | `src/data/links.ts` |
| Home page text, research cards, career path | `src/pages/index.astro` |
| Colours and fonts | `src/styles/global.css` |

## Running locally

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Pages settings: Settings → Pages → Source must be **GitHub Actions**.
