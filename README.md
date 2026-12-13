# Ujjwal Balaji’s portfolio

A Next.js adaptation of the layout and interactions from [gregskril.com](https://gregskril.com/), based on the supplied source repository and five screenshots. The page keeps the spacious introduction, rounded typography, continuous line animation, outlined buttons, project rows, and draggable collage. Personal content, illustrations, and colors belong to Ujjwal’s version.

## Run locally

Use Node.js 24 or newer. Node.js 20.19+ (20.x) and 22.13+ (22.x) also meet ESLint 10’s requirements.

```sh
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a fresh checkout, run `npm ci` first.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

## Pages and interactions

- `/`: an introduction, coding illustration, projects, draggable notebook, and contact links.
- `/projects`: project descriptions, technologies, and available website/source links.
- `/about`: experience, education, mentoring, community work, and tools.
- `/blog`: your Hashnode articles, newest first, in the same visual style as the projects page.
- `/blog/[slug]`: an internal reading page for each article, with formatted prose, tables, and code blocks.

## Blog feeds

The blog is seeded with 15 existing Hashnode articles imported from the previous local portfolio. Full article content is saved in `content/blog/posts.json`, so reading pages work without a live feed connection. The application does not depend on the old portfolio folder.

Refresh the posts with:

```sh
npm run blog:sync
```

Feeds are configured in `content/blog/feeds.json`:

- `https://ujjwal18.hashnode.dev/rss.xml`
- `https://chatteronai.hashnode.dev/rss.xml`

The sync script also runs automatically before `npm run build`. It follows RSS/Atom next-page links, removes duplicate URLs, sanitizes article HTML, and keeps previously imported posts. A recent-only feed will not remove older articles from the archive. Feed excerpts will not replace a saved full article; complete content updates can replace it. If a feed exposes only an excerpt for a new article, its page links to the full version on Hashnode.

When a feed is unavailable, builds use the saved archive. A manual sync reports a nonzero exit status if any source fails. RSS cannot recover older posts a publication no longer exposes; retain the archive to preserve that history.

To import an existing collection of Markdown articles that includes original Hashnode links:

```sh
npm run blog:import-local -- /path/to/articles
```

Hashnode is the only imported platform. The homepage’s “My writing” button opens `/blog`; platform profile links remain available in the contact section.

The line draws the portrait and follows scrolling through the page. Eyes follow the pointer and blink. Notebook pages can be dragged; clicking or pressing Enter opens a lightbox. Mechanical keyboard stickers sit on the original bread stickers’ corners and can also be dragged. Click a key, or focus a keyboard and press Enter, Space, or a letter, to animate a key press and hear a locally generated mechanical switch sound. Audio starts only after an interaction and needs no downloads. The lightbox supports arrow keys, previous/next buttons, touch swipes, Escape, and returning focus to the print. The theme follows the system preference and remembers a manual choice. Reduced motion displays the complete line, skips animated transitions, and highlights keyboard presses without moving the keys.

## Personalize

- Personal links, projects, experience, and tools: `lib/portfolio.ts`.
- Blog feeds and imported content: `content/blog/`.
- Homepage text: `components/portfolio.tsx`.
- Colors and layout: `app/globals.css`.
- Line portrait: `lib/story/portrait.js`.
- Coding illustration: `components/coding-illustration.tsx`.
- Notebook pages: `public/images/notebook/` and `lib/story/notebook.ts`.
- Profile image and résumé: `public/images/ujjwal-profile.webp` and `public/ujjwal-balaji-resume.pdf`. The square profile crop is derived from the original photo at `public/images/ujjwal.png`.

The camera-roll concept is adapted into an illustrated notebook using Ujjwal’s projects and interests. It does not use Greg’s personal photos. Replace the entries with your own photos to turn it into a camera roll; update each entry’s width, height, alt text, and caption.

## Sources and verification

The design was inspected from `gregskril.com-main/` and the screenshots in `referance/`. Those folders are excluded from application linting, typechecking, and version control. The running app does not depend on the reference folder.

Personal facts and the résumé came from the existing local `portfolio-v2` project and its public résumé. The newer portfolio data supplied current employment at Genpact. Exact repository links were only available for the previous portfolio; other projects link to the verified GitHub profile until `sourceUrl`/`liveUrl` are added.

The continuous-line regression check validates finite drawing geometry and lifecycle cleanup at seven widths, including the mobile breakpoint. Blog tests cover RSS/Atom parsing, HTML sanitization, pagination, archive retention, and Markdown rendering. Browser startup and local servers are blocked by the current agent sandbox, so full visual and interaction testing in a browser remains a manual check.

See `NOTICES.md` for reference credits.

## Deploy

Import this folder as a Next.js project on Vercel with `npm run build` as the build command. Fonts, illustrations, and social images are local; no API keys are required. Vercel’s production URL is detected automatically. Set `NEXT_PUBLIC_SITE_URL` to your live URL for a custom domain or another host.
