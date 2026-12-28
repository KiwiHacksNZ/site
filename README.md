# KiwiHacks Site

Built with [Astro](https://astro.build) and [Bun](https://bun.sh).

## Development

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build
```

## Content (Sanity)

Showcase projects and community events live in Sanity. Create `.env` with:

```bash
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
```

Both must be `PUBLIC_`-prefixed — Astro only exposes that prefix to the browser,
which the Studio bundle needs.

Set the same two vars in Vercel. Edit content at `/studio` (locally
`http://localhost:4321/studio`), and add both origins under
Sanity → API → CORS origins with credentials allowed.

Community events on `/events` come from the **Event** type in
Studio. Organisers request a listing through the Fillout form at
`/submit-event`; a developer checks the request and adds it in Studio.

## KiwiHacks Play

The game server directory lives at `/play`. Add games to
[`src/Play/games.json`](src/Play/games.json). Each entry supplies a server card,
join instructions and optional world links. The game server rules live at
`/play/code-of-conduct`, separate from the general KiwiHacks rules.

The browser checks `https://mc.kiwihacks.com/api/stats` every 15 seconds
while the tab is visible. Controller entries count only the running servers
listed in `status.servers`. Minecraft's optional `status.players` file supplies
per-world counts. If it is unavailable those lines stay blank. Both JSON
endpoints need to allow requests from `https://www.kiwihacks.com` and
`https://kiwihacks.com` via CORS.

`/play/survival/map/` embeds the Survival map from
`https://mc.kiwihacks.com/survival/map/`. In development Vite proxies the
public `/survival/map/` path so localhost and LAN previews can show the map
under its same-origin framing policy. Production embeds it directly.
`/play/map` and `/play/mcmap/` redirect there and keep the selected world.
Account linking goes to `https://mc.kiwihacks.com/login`. The build needs no
connection to the game servers.
