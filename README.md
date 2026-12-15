# miguelwise.com

Personal site built with [Astro](https://astro.build) and hosted on Netlify.

## Adding content

- People Spaces entries: Markdown files in `src/content/spaces/`
- Articles: Markdown files in `src/content/writing/` (create the folder for the first one)

Add `draft: true` to keep an entry off the site; remove that line to publish it.
The Writing link appears once there is a published article.

The required fields at the top of each file are listed in `src/content.config.ts`.

## Commands

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start a local server at `localhost:4321` |
| `npm run build`   | Build the site to `dist/`               |
| `npm run preview` | Preview the build locally               |
