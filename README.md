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

- `/`: an introduction, coding illustration, projects, “Through my lens” photo pile, and contact links.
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

The line draws the portrait and follows scrolling through the page. Eyes follow the pointer and blink. Photos can be dragged; clicking or pressing Enter opens a lightbox. Mechanical keyboard stickers sit on the original bread stickers’ corners and can also be dragged. Click a key, or focus a keyboard and press Enter, Space, or a letter, to animate a key press and hear a locally generated mechanical switch sound. Audio starts only after an interaction and needs no downloads. The lightbox supports arrow keys, previous/next buttons, touch swipes, Escape, and returning focus to the print. The theme follows the system preference and remembers a manual choice. Reduced motion displays the complete line, skips animated transitions, and highlights keyboard presses without moving the keys.

## Personalize

- Personal links, projects, experience, and tools: `lib/portfolio.ts`.
- Blog feeds and imported content: `content/blog/`.
- Homepage text: `components/portfolio.tsx`.
- Colors and layout: `app/globals.css`.
- Line portrait: `lib/story/portrait.js`.
- Coding illustration: `components/coding-illustration.tsx`.
- Photos and their descriptions: `public/images/notebook/` and `lib/story/notebook.ts`.
- Profile image and résumé: `public/images/ujjwal-profile.webp` and `public/ujjwal-balaji-resume.pdf`. The square profile crop is derived from the original photo at `public/images/ujjwal.png`.

“Through my lens” shows 12 personal photos in a loose collage with two, three, or four columns. Each photo keeps its natural proportions; placing the next photo in the shortest column balances mixed image sizes. The gallery assets are browser-ready WebP images with a maximum dimension of 1920 pixels. Update `alt` and `caption` in `lib/story/notebook.ts` to add your descriptions. When replacing a photo, update its `src`, `w`, and `h` to match the oriented image.

## Sources and verification

The design was inspected from `gregskril.com-main/` and the screenshots in `referance/`. Those folders are excluded from application linting, typechecking, and version control. The running app does not depend on the reference folder.

Personal facts and the résumé came from the existing local `portfolio-v2` project and its public résumé. The newer portfolio data supplied current employment at Genpact. Exact repository links were only available for the previous portfolio; other projects link to the verified GitHub profile until `sourceUrl`/`liveUrl` are added.

The continuous-line regression check validates finite drawing geometry and lifecycle cleanup at seven widths, including the mobile breakpoint. Blog tests cover RSS/Atom parsing, HTML sanitization, pagination, archive retention, and Markdown rendering. The photo gallery was checked in a browser at 320, 390, 566, 820, 935, and 1440 pixels, including all image loads, natural proportions, lightbox navigation, touch, focus return, dragging, keyboard stickers, and server-rendered layout.

See `NOTICES.md` for reference credits.

## Deploy

Import this folder as a Next.js project on Vercel with `npm run build` as the build command. Fonts, illustrations, and social images are local; no API keys are required. Vercel’s production URL is detected automatically. Set `NEXT_PUBLIC_SITE_URL` to your live URL for a custom domain or another host.
