# frameos.net

The FrameOS website and documentation, served at [frameos.net](https://frameos.net).

Built with [Next.js](https://nextjs.org/) and [Fumadocs](https://fumadocs.dev/), exported as a
fully static site.

## Editing content

All content is plain Markdown/MDX:

- `content/docs/guide/` - the guide (`/guide/...`)
- `content/docs/devices/` - device pages (`/devices/...`)
- `content/docs/cases/`, `content/docs/faq.mdx` - `/cases`, `/faq`
- `content/blog/` - blog posts; the file name is the URL slug, the date lives in frontmatter
- `meta.json` files control sidebar order

Frontmatter is `title` + `description` (+ `date` for blog posts). Images live in `public/images/`
and are referenced as `/images/...`.

A device's support status is `device.status` in its page's frontmatter (`tested`, `untested`,
`unsupported`). Text that repeats it (the page's own Status section, a row in a buying guide, a
list of tested panels) must agree: `npm run check:devices`, which runs before every build, fails
when a 🟢 / 🟡 / ⚪ next to a device link says otherwise. Change the frontmatter first, then the
text.

The landing page is `app/(home)/page.tsx` - the use-case cards (`useCases`: a sentence, one link, a
`note` where it runs only somewhere, and a few rotating pictures), app-tour slides, and feature cards are plain data arrays
at the top of that file. A card opens on a photo or a clip of a frame in a room (clips are 800x600 H.264 in `public/videos`, their first frame the poster); a scene's screenshot is
`fit: 'contain'` and is shown as a screen. A picture marked `mockup: true` is made by AI
(`scripts/homepage-mockups`: a prompt per shot, with the scene's own screenshot as a reference so the
screen shows what FrameOS draws) and is labelled "AI mockup" on the page; replace its file with a real
photo and drop the mark. A picture can also be a `placeholder` that says what should be pictured. Room
photos for the cards are in `public/images/home`, mockups in `public/images/home/mockups`, at most
1200 px.

## Development

```bash
npm install
npm run dev          # dev server on http://localhost:3456
npm run build        # static export into out/
npm run start        # serve out/ locally
```

## Deployment

Cloudflare Pages should use build system v3 with Node.js 22. The repository pins Node.js to
22.16.0 via `.nvmrc` and `wrangler.toml` sets the Pages output directory to `out/`; keep the
Pages build command as `npm run build`.

Deploy by serving the `out/` directory from any static host. `public/install.sh` is served at
https://frameos.net/install.sh - keep that path intact, the main repo's README curls it.
