# tuff · halo.rip template — clean rebuild

A from-scratch rebuild of the halo.rip profile template
`tuff` (`/templates/preview/947cabfb-0057-4164-a345-c5161300f17d`), taken apart
from the saved page snapshot + the live page (runtime chunks, DOM, assets) and
rewritten as plain HTML + CSS + vanilla JS. No framework, no build step, no
dependencies.

```
halo-tuff-template/
├─ index.html                  page shell (fixed chrome + section skeletons)
├─ assets/
│  ├─ css/style.css            all styles (tokens, cards, badges, enter screen, cursor, responsive)
│  ├─ fonts/inter-latin.woff2  Inter variable (latin subset)
│  ├─ js/data.js               ← edit content + settings here
│  ├─ js/app.js                renderers + behaviour
│  ├─ img/
│  │  ├─ avatar-frame.png      angry.png avatar ring
│  │  ├─ banner.gif            profile banner (hands)
│  │  ├─ cover.jpg             "crush" cover art
│  │  ├─ cursor.png            hand-drawn triangle cursor
│  │  ├─ badge-rich.png        "Rich" badge glyph (recoloured white via SVG filter)
│  │  └─ anime/01…12           AniList posters (4 recovered + 8 fetched from AniList)
│  ├─ music/crush.mp3          2hollis — crush
│  └─ video/background.mp4     looping background clip (2560×1440, 15 s)
└─ README.md
```

## Open it

Double-click `index.html`, or serve the folder:

```powershell
npx serve halo-tuff-template
```

Opening the page lands straight on the profile (the `-.-` enter screen is off
by default — set `settings.enterScreen.enabled = true` in `data.js` to bring it
back). The profile reveal plays on load and the track starts muted (click the
volume button to unmute).

## What's reproduced

**Layout / look (measured against the original DOM, 1440×1000 + 390×844)**

- Fixed black page, looping background video, faint `old-tv` scanline/vignette overlay.
- Main section (100 svh, centred, 768 px stack):
  - Profile card — 16 px radius, glass surface, glow shadow, 3 px white outline,
    rotating conic “premium” border (`::before` blur + `::after` crisp, 6 s),
    160 px banner with bottom mask fade, 120 px avatar with `angry.png` ring,
    30 px glowing username, **badge strip next to the username**, subtitle with
    description glow + typewriter caret.
  - Badge strip — `rgba(255,255,255,.13)` pill (radius 40, blur 12, 1 px
    transparent border + conic premium border, glow), 20 px monochrome white
    glyphs: halo.rip **Premium** star + **Owner** crown on the ends, Discord
    Staff / Partner / Early Verified Bot Developer / Moderator Programs Alumni
    in between (`img/discord-badges/*` recoloured via feFlood/feComposite; add
    `color: true` to a badge to keep its original colours), hover lift −2 px +
    `.halo-tooltip-pill` with the badge name, stacked under the name at <640 px
    (same as the original).
  - Discord widget (half width, side by side with Valorant) — 74 px round
    avatar + 16 px status dot bottom-right, display name link to
    `discord.com/users/1351626135938531338` (`dir="auto"` for the Arabic name),
    optional badge row / avatar decoration / nameplate video, activity line
    (`Currently doing nothing`) and the background video from halo.rip/rez's
    Discord widget (gothica "nevermore" nameplate webm + poster, saved locally;
    a dark left-to-right shade keeps the text readable). Data for the user id
    was looked up via japi.rest and baked into `data.js` (avatar + offline
    status icon saved locally, no runtime API call). Name row also carries the
    same 13 Discord badges as /rez (Nitro Opal, Staff, Partner, Verified
    Developer, Moderator Alumni, HypeSquad Events, Bravery, Bug Hunter Gold,
    Early Supporter, Account Age, Streaming, Game Time, Game Variety — 20 px
    icons, hover tooltip with the badge name); when name + badges overflow the
    card the row runs a seamless **infinite loop** marquee (duplicated copy,
    `translateX 0 → -50%`, linear, ~13.7 px/s, 32 px gap, pauses on hover).
  - GitHub widget (half width, right side — replaces Valorant) — 74 px rounded
    avatar, display name + `@login` linking to `github.com/phwyverysad`,
    stats row (`40 repos`, `1,032 contribs` in GitHub green), and a 53 × 7
    contribution heatmap for the last year (368 days, levels 0–4, GitHub dark
    green scale, 1 px cells, hover title = date). Data pulled from the GitHub
    REST API (`/users/phwyverysad`, `/repos`) and
    `github.com/users/phwyverysad/contributions` and baked into `data.js`
    (`contributions.levels` = 368 digits, `total: 1032`); avatar saved locally.
    (The Valorant renderer is still in `app.js` if you want it back.)
  - 10 language / tooling icons (Rust, C, C++, C#, Go, Java, Python,
    TypeScript, PowerShell, Batch script) — 29 px white glyphs with
    drop-shadow glow (simple-icons paths + devicon Java coffee cup inlined as
    CSS masks), hover/focus tooltip with the language name (no click action).
    Add `address` to an entry in `data.js` `socials` to turn it back into a
    click-to-copy button with toast.
  - Views (eye + count) bottom-left, like / dislike bottom-right (both glow).
  - **Like / Dislike system** — counts (`profile.likes` 34, `profile.dislikes`
    0), outline ↔ filled icon swap, `aria-pressed`, hover/focus tooltip
    `Like (34)` / `Dislike (0)` using the original `.halo-tooltip-pill` style
    (blur glass pill above the button, flips below if < 44 px from the top,
    clamped to the viewport, `haloTipIn` 0.13 s). Click rules match the live
    component: click again undoes, clicking the other side switches the vote
    and decrements the previous count. State persisted in
    `localStorage` (`halo-template:vote:<username>`).
  - **View counter** — base `profile.views` (1,671), each page load adds +1
    (`profile.viewsIncrement`), formatted with commas (`1,672`), stored in
    `localStorage` (`halo-template:views:<username>`), hover/focus tooltip
    `1,672 views`.
  - Music card — 102 px, 2 px padding, 64 px cover, title/artist, prev / play /
    next, seek bar with gradient fill + 12 px thumb, times, and a 288 px synced
    lyrics column on desktop (78 px tall) or a 112 px block under the card on
    mobile, masked top/bottom.
- Anime section (100 svh, max 1024 px): “Anime” + description, 4-column grid of
  35 px cards (3 px border, glass gradient, poster 3:4 with hover zoom, title,
  amber star score, year, uppercase format badge), pagination arrows + dots.
- Audio Player section: 35 px card with blurred cover backdrop, 74 px cover,
  title + animated equalizer bars, artist, controls + full-width seek, 336 px
  large-lyrics scroller (20 px → 30 px at ≥640 px, gap 16 px, 18 %/82 % mask).
- Floating chrome: volume pill top-left (muted until you enter, hover expands
  the slider), comments button top-right with count badge + popover, right-middle
  section dots (active = 8×20 pill), bottom “Scroll for more” hint with bouncing
  arrow.

**Behaviour**

- **Enter screen** (`premium_customize.enterScreen`) — click-anywhere overlay:
  accent veil `rgba(accentColor, accentOpacity%)` + backdrop blur, glowing
  `enter-text` (`-.-`), animations `fade`, `vertical-split` (default),
  `horizontal-split`, `slide-up/down/left/right`; content scales `.96` + fades,
  overlay unmounts after `duration` (1205 ms). Scroll content is `visibility:
  hidden` until the split starts; clicking unmutes + starts the track (like the
  original).
- **Profile intro** (`premium_customize.profileAnimation`, default `reveal`,
  676 ms) — WAAPI, cubic-bezier(.22,1,.36,1): card + audio card fade in (delay
  0), avatar → username → description → widgets → links → metadata → reactions
  rise from `translateY(-28px) scale(.8)` with 338 ms stagger (duration × 0.5),
  fill both, cancelled on finish. Also supports `fade`, `pop`, `float-up`,
  `bloom-in`, `focus-in`, `elastic`, `motion-blur`.
- **Custom cursor** — exact port of the live `canvas-trail` WebGL "star trail"
  (same GLSL vertex/fragment shaders, 320 000 points, 800 points spawned per
  mousemove segment, uniforms: size .08, minSize .5, speed .00115, fadeSpeed
  1.4, spread 20, maxSpread 2, maxZ 100, maxDiff 250, diffPow .24, additive
  blending). Cursor image = 28 px triangle centred on the pointer (hotspot
  50 %/50 %), `drop-shadow(0 0 8px rgba(255,255,255,.22))`, hidden until the
  first mouse move. Disabled for touch pointers.
- **Scroll reveal** (collection pages) — the Anime section's header + cards are
  `[data-collection-reveal]` parts driven by an IntersectionObserver on the
  scroll container (`threshold 0`, `rootMargin -1px 0px`): entering the viewport
  animates header then cards with a short 110 ms stagger (0 / 110 / 220 / 330 /
  440 ms), 760 ms duration, `cubic-bezier(.16,1,.3,1)`, `translateY(-22px)
  scale(.92)` → none, `will-change` set only while animating. Leaving cancels
  and resets so it replays every time you scroll back; switching anime pages
  animates the new cards with the same stagger.
- Typewriter cycles `:D` → `founder of halo.rip` → `founder of wavebot.lol`
  (103 ms type / 20 ms delete / 1.5 s hold — original config values).
- One transport drives both music cards: real `<audio>` playback of
  `assets/music/crush.mp3` (duration 146.308934 s), play/pause, seek sync,
  lyric click-to-seek, active line + neighbour blur/opacity/scale, auto-centred
  lyrics track, equalizer pause state. Full synced lyrics (42 lines, original
  LRC timings 0.73 s → 145.26 s; the trailing empty line renders `♪`).
  Playback starts audible on load (`startMuted: false`, volume 80); if the
  browser blocks sound autoplay the button stays on ▶, a “Click anywhere to play
  music” toast appears and the first click / key press / touch starts playback.
- Anime carousel: 12 items, 4 per page, 3 pages, wrap-around arrows + dots,
  **auto-advance** every 3 s (`anime.autoRotate` / `rotateMs`, the original
  `auto_scroll_enabled` + `time_per_page`) while the Anime section is active —
  desktop pointer only, off with reduced motion, paused while dragging, timer
  restarted on every page change (manual or auto), stopped when hidden,
  **mouse / touch swipe** on the grid (gesture only — cards stay put while you
  drag, commit on 56 px or flick > 0.45 px/ms, click suppressed after a drag),
  horizontal wheel / trackpad swipe — every page change (arrows, dots,
  auto-advance, swipe, horizontal wheel) plays the live framer-motion
  `AnimatePresence mode="wait"`
  animation: old grid exits 300 ms ease-out (`opacity 1→0`, `x → ∓40 px`),
  content swaps, new grid enters 300 ms ease-out (`opacity 0→1`, `x ±40 px → 0`)
  with direction awareness (forward: out left / in from right, backward
  mirrored).
- **Section snapping (like halo.rip/rez)** — `settings.sectionLayout: "snap"`:
  one mouse-wheel notch or key press glides to the next/previous section with a
  1200 ms easeOutExpo rAF tween (`1.001 − 2^(−10t)`), wheel repeats inside
  180 ms are swallowed, wheels during an animation are ignored; free scrolls
  (scrollbar drag / trackpad / programmatic) settle and snap to the nearest
  section edge 180 ms after the scroll stops; inner scrollable areas and
  sections taller than the viewport keep native scrolling until their edge;
  touch pointers use native CSS `scroll-snap-type: y mandatory`; keyboard
  ArrowUp/Down, PageUp/Down, Space, Home, End; dot clicks animate the same
  tween. The “Scroll for more” hint shows only on the first section. Set
  `sectionLayout: "free"` for ordinary scrolling.
- Language icons show a tooltip with the language name; entries with `address`
  copy it + show a toast. Like/dislike persist in
  localStorage; comments popover opens/closes (Esc + outside click).
- Responsive breakpoints: ≤700 px card overrides (18 px padding, 88 px avatar,
  15 px subtitle, 10 px gaps, 30 px bottom padding), ≤639 px single-column
  widget + stacked username/badges, 768 px+ desktop lyrics column, 640 px+ large
  lyrics / scroll hint.

## What's in `data.js`

| Key | Purpose |
| --- | --- |
| `profile` | name, avatar letter/frame, banner + position/gradient, typewriter, views, `location` (e.g. `"Thai"` — pin + text next to views, empty hides it), `badges[]`, widgets, language icon `socials[]` |
| `music` | autoplay/muted/volume/loop, cover, `track {title, artist, src, duration}`, timed `lyrics [{t, text}]` |
| `anime` | title, description, `perPage`, `items` (title, score 0–100, year, format, url, cover) |
| `audioPlayer` | section title |
| `sections` | ordered sections + dot labels (`main`, `anime`, `audio-player`) |
| `settings.enterScreen` | `enabled`, `text`, `animation`, `duration`, `accentColor`, `accentOpacity`, `accentBlur`, `textColor` |
| `settings.profileAnimation` | `enabled`, `type` (`reveal` / `fade` / `pop` / `float-up` / …), `duration` |
| `settings.cursor` | `enabled`, `image`, `effect` (`spark-trail` / `none`), `color` |
| `settings` (rest) | navigator on/off, indicator text, autoScroll, background video/effect, comments count, premiumBorders, `tabTitle` (`@qq` — typed forward, held, deleted back, looped) |

## Recovered assets (from the live site / snapshot)

| Asset | Source |
| --- | --- |
| `video/background.mp4` | `/api/file?pathname=background%2F…%2F1785761729671-…mp4` (28,246,597 bytes) |
| `img/banner.gif` | `/api/file?pathname=banner%2F…gif` |
| `img/cover.jpg` | `/api/file?pathname=badge-media%2F…-cover.jpg` |
| `img/cursor.png` | `/api/file?pathname=cursor%2F…png` |
| `img/badge-rich.png` | `/badges/rich.png` |
| `img/discord-avatar.png` | `cdn.discordapp.com/avatars/1351626135938531338/…png?size=256` |
| `img/discord-status-offline.png` | `/platform-icons/discord-status/offline.png` |
| `img/discord-nameplate.webm` / `-poster.png` | `cdn.discordapp.com/assets/collectibles/nameplates/gothica/nevermore/…` (from halo.rip/rez's Discord widget) |
| `img/discord-badges/` (13 files) | `/badges/discord/*` from halo.rip/rez's Discord widget |
| `img/github-avatar.png` | `avatars.githubusercontent.com/u/179098808?v=4` (phwyverysad) |
| `music/crush.mp3` | `/api/file?pathname=music%2F…crush.mp3` |
| `img/avatar-frame.png` + `anime/01…04` | from the saved page `_files` folder |
| `anime/05…12` | AniList CDN covers (same URLs the original config points at) |

## Notes / intentional differences

- **Auto-advance** — the original preview config had
  `auto_scroll_enabled: true, time_per_page: 3`; the Anime carousel now uses
  exactly that (3 s per page while active). `settings.autoScroll` (whole-page
  auto-paging) stays off by default.
- **Comments** — the button/popover/count match the design; there is no
  backend, so it only shows the count from `settings.comments.count`.
- **Fonts** — Inter (variable, latin subset) is self-hosted in
  `assets/fonts/inter-latin.woff2`; the original's exact self-hosted woff2 files
  were not in the saved snapshot. `♪` falls back to the system font (not in the
  latin subset).
- **Widget/social glyphs** — the original masks pointed at `/platform-icons/*.svg`
  (not saved); identical shapes come from simple-icons, inlined as data-URI masks.
- **Enter screen look** — the template config uses `vertical-split`, 1205 ms,
  accent `rgba(0,0,0,.27)` + blur 0. A profile like `halo.rip/rez` uses `fade`,
  801 ms, accent `rgba(0,0,0,.25)` + blur 2 — set those in
  `settings.enterScreen` if you prefer the solid-black fade.
- **Cursor effect source** — the star-trail shaders, buffer layout, spawn count
  (800 points / segment, 320 000 pool) and uniform values were lifted verbatim
  from the live cursor chunk (`/_next/static/chunks/8947.*.js`).
