# Kikifolio

Personal portfolio of Khiara Razzolini, who builds things that work, and the details nobody sees.

**Live:** https://kikifolio.netlify.app

## Stack

React 18, TypeScript, Vite, Tailwind CSS and Lucide icons. Hosted on Netlify, with the contact form on Netlify Forms.

## Run it

```bash
npm install
npm run dev      # http://localhost:8080
npm run lint
npm run build    # output in dist/
```

## Editing the content

Content lives in `src/data`, separate from the components:

| File | What it holds |
| --- | --- |
| `about.ts` | About text, milestones and soft skills |
| `projects.ts` | Case study, featured projects and other work |
| `experience.ts` | Work experience |
| `skills.ts` | Skill groups and the project where each one shows |
| `education.ts` | Degrees, training and progress |
| `certifications.ts` | Certifications list and images |
| `site.ts` | Contact links and CV |

- An empty link hides its button. A missing project image shows a kanji placeholder.
- Projects with status `in-progress` or `placeholder` use the dashed card.
- Everything still to be filled in is marked with `TODO(kiki)`.

## Structure

```
public/            favicon, OG image, _headers, robots.txt, sitemap.xml
src/
  assets/          images in WebP and the CV
  components/      page sections and shared pieces
  data/            site content
  hooks/           reveals, scroll and pointer motion, glass refraction
  pages/           home and 404
```

## Glass and motion

- Glass lives in `src/index.css` (`.glass`). Without `backdrop-filter` it falls back to a solid translucent surface.
- Refraction is an SVG displacement map, added only in Chromium on desktop (`useRefraction.ts`).
- No animation library. With `prefers-reduced-motion` everything is static and visible.
- A new kanji has to be added to the `text=` list of Noto Serif JP in `index.html`.

The contact form needs its fields in two places: `src/components/ContactForm.tsx` and the hidden copy in `index.html`
that Netlify reads at build time.

## Contact

khiararazzolini@gmail.com · [GitHub](https://github.com/razzolinik) · [LinkedIn](https://www.linkedin.com/in/razzolinik/)
