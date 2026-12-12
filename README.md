# Dhruv Melekar — Portfolio

A personal portfolio for Dhruv Melekar: IT student, aspiring software
developer, graphic designer, footballer and co-founder of Dhruv Yogesh
Football Club. One long page with a counted intro, a big name, a skills
grid, project cards, education and a football section.

## Run it

```sh
bun install
bun run dev        # http://127.0.0.1:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

## Make it yours

- `src/data/site.ts` holds all the text: name, roles, about, facts, socials,
  education, skills and projects. Edit this file first.
- `src/app/pages/Home.tsx` holds the sections: hero, about, skills, projects,
  education and DYFC.
- `src/app/components/Footer.tsx` holds the contact block.
- `src/styles.css` holds the theme: near-black paper, warm off-white ink and
  one lime accent. Bricolage Grotesque is the display face.
- `public/images/dyfc.jpg` is the football photo. Replace it with a club photo
  of your own if you have one.

Motion respects `prefers-reduced-motion`, and the intro runs once per tab.
The site is one page with anchor links, so no router is needed.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
