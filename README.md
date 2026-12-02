# Kikifolio

Personal portfolio of Khiara Razzolini, full-stack developer working with React, Node, Java and automation in n8n.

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
| `projects.ts` | Case study, featured projects and other work |
| `experience.ts` | Work experience |
| `skills.ts` | Capabilities and the project that proves each one |
| `education.ts` | Degrees, training and progress |
| `certifications.ts` | Certifications carousel |
| `services.ts` | Freelance services listed in Contact |
| `site.ts` | Contact links and CV |

- An empty link hides its button. A missing image shows a placeholder with the project name.
- Projects with status `in-progress` or `placeholder` use the dashed card.
- Everything still to be filled in is marked with `TODO(kiki)`.

## Structure

```
public/            favicon, OG image, _headers, robots.txt, sitemap.xml
src/
  assets/          images in WebP and the CV
  components/      page sections and shared pieces
  data/            site content
  hooks/           scroll reveal
  pages/           home and 404
```

The contact form needs its fields in two places: `src/components/ContactForm.tsx` and the hidden copy in `index.html`
that Netlify reads at build time.

## Contact

khiararazzolini@gmail.com · [GitHub](https://github.com/razzolinik) · [LinkedIn](https://www.linkedin.com/in/razzolinik/)
