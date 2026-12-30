# FOSS Club GEC Sheikhpura

We’re a student-run free and open source software club at Government Engineering College, Sheikhpura, Bihar. We use this site to share workshop notes, showcase student projects and help new members get started.

**[Visit the website](https://fossclubgecsheikhpura.pages.dev)** · [Events](https://fossclubgecsheikhpura.pages.dev/events/) · [Learning resources](https://fossclubgecsheikhpura.pages.dev/resources/) · [Join the club](https://fossclubgecsheikhpura.pages.dev/join/)

## Run locally

The site uses Astro and Tailwind CSS. With Node.js 24 and npm installed, run:

```sh
git clone https://github.com/fossism/fossclubgecsheikhpura-site.git
cd fossclubgecsheikhpura-site
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321) to see your changes.

## Contribute

Corrections, new resources and workshop recaps are welcome. Here’s where to start:

- **Events:** Copy a similar Markdown file in [`src/content/events`](src/content/events). Give it a new filename, update the event details at the top and write your recap below.
- **Learning resources:** Add or edit a guide in [`src/content/resources`](src/content/resources).
- **Team and homepage projects:** Update `TEAM_MEMBERS` or `PROJECTS` in [`src/data/club.ts`](src/data/club.ts).

Run `npm run build` before opening a pull request. To check the production build locally, run `npm run preview`. For visual changes, include a screenshot in your pull request.

Cloudflare Pages creates a preview for each pull request and publishes the site when changes land on `main`.
