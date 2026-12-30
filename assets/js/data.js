/*
 * halo.rip · "tuff" profile template — content + settings
 * -------------------------------------------------------
 * Everything the page shows is driven by this object.
 * Edit the values here and reload index.html — no build step.
 */
window.HALO_TEMPLATE = {
  meta: {
    title: "@qq",
    description: "A halo.rip profile template. Tap Use Template to apply it to yours."
  },

  /* ---------------------------------------------------------------- profile */
  profile: {
    displayName: "phwyverysad",
    username: "phwyverysad",
    avatarLetter: "P",
    avatarImage: "",                                   // empty → letter avatar
    avatarFrame: "assets/img/avatar-frame.png",        // angry.png ring overlay
    banner: "assets/img/banner.gif",                   // empty → no banner image
    bannerPosition: { x: 50, y: 49 },                  // object-position %
    bannerGradient: 38,                                // bottom fade height (%)

    // Subtitle typewriter (premium_customize.typewriter)
    typewriter: {
      enabled: true,
      descriptions: [":D", "founder of halo.rip", "founder of wavebot.lol"],
      typingSpeed: 103,                                // ms / char
      deletingSpeed: 20,                               // ms / char
      delay: 1500,                                     // ms pause on full text
      color: "#FFFFFF",
      cursor: "|"
    },

    views: 1671,               // base view counter (each visit adds +1, stored locally)
    viewsIncrement: true,      // set false to only display the base number
    location: "Thai",          // shown next to the view count (empty hides it)
    likes: 34,                 // base like count (click toggles like/unlike)
    dislikes: 0,               // base dislike count

    // Badge strip next to the username. First slot = halo.rip "Premium" star,
    // last slot = halo.rip "Owner" crown; middle four = Discord badges from
    // /rez (Staff, Partner, Developer, Moderator), all monochrome white + glow.
    // icon = built-in glyph key; image = PNG (recoloured white unless `color: true`).
    badges: [
      { id: "premium",   name: "Premium",                      description: "Have access to premium features.", icon: "starFill" },
      { id: "staff",     name: "Discord Staff",                description: "Discord staff member.", image: "assets/img/discord-badges/staff.png" },
      { id: "partner",   name: "Partnered Server Owner",       description: "Owner of a partnered Discord server.", image: "assets/img/discord-badges/partner.png" },
      { id: "developer", name: "Early Verified Bot Developer", description: "Early verified Discord bot developer.", image: "assets/img/discord-badges/developer.png" },
      { id: "moderator", name: "Moderator Programs Alumni",    description: "Alumni of the Discord Moderator Programs.", image: "assets/img/discord-badges/moderator.png" },
      { id: "owner",     name: "Owner",                        description: "Be a part of the halo.rip owner team.", icon: "crown" }
    ],

    // Widget cards (half-width each, side by side like the original)
    widgets: [
      {
        type: "discord",
        label: "Discord",
        accent: "#5865F2",
        userId: "1351626135938531338",
        displayName: "انا ابحث عن صديق",
        username: "sdsdsdasdaaa02",
        avatar: "assets/img/discord-avatar.png",
        avatarDecoration: "",              // optional Discord avatar decoration APNG
        status: "offline",                 // offline | online | idle | dnd
        statusIcon: "assets/img/discord-status-offline.png",
        activity: "",                      // optional second line if no username
        // "Member since" line — disabled (createdAt empty hides it).
        // Set e.g. createdAt: "2025-03-18T18:39:42.807Z" to show it again:
        // "Member since / Mar 19, 2025" (en-US, Asia/Bangkok).
        createdAt: "",
        joinedLabel: "Member since",
        joinedLocale: "en-US",
        // background video from halo.rip/rez's Discord widget (gothica/nevermore nameplate)
        nameplate: "assets/img/discord-nameplate.webm",
        nameplatePoster: "assets/img/discord-nameplate-poster.png",
        // Discord badges from halo.rip/rez's Discord widget (same 13, same order)
        badges: [
          { alt: "Discord Nitro (Opal)", src: "assets/img/discord-badges/premium_opal.png" },
          { alt: "Discord Staff", src: "assets/img/discord-badges/staff.png" },
          { alt: "Partnered Server Owner", src: "assets/img/discord-badges/partner.png" },
          { alt: "Early Verified Bot Developer", src: "assets/img/discord-badges/developer.png" },
          { alt: "Moderator Programs Alumni", src: "assets/img/discord-badges/moderator.png" },
          { alt: "HypeSquad Events", src: "assets/img/discord-badges/events.png" },
          { alt: "HypeSquad Bravery", src: "assets/img/discord-badges/bravery.png" },
          { alt: "Discord Bug Hunter (Gold)", src: "assets/img/discord-badges/bughunter2.png" },
          { alt: "Early Supporter", src: "assets/img/discord-badges/earlysupporter.png" },
          { alt: "Account Age (Primordial)", src: "assets/img/discord-badges/account_age_primordial.svg" },
          { alt: "Streaming (Phenomenon)", src: "assets/img/discord-badges/streaming_phenomenon.svg" },
          { alt: "Game Time (Eternal)", src: "assets/img/discord-badges/game_time_eternal.svg" },
          { alt: "Game Variety (Universalist)", src: "assets/img/discord-badges/game_variety_universalist.svg" }
        ],
        url: "https://discord.com/users/1351626135938531338"
      },
      {
        // GitHub card — data pulled from api.github.com/users/phwyverysad
        // + github.com/users/phwyverysad/contributions (last 12 months).
        type: "github",
        label: "GitHub",
        accent: "#39d353",
        login: "phwyverysad",
        name: "qq",
        avatar: "assets/img/github-avatar.png",
        url: "https://github.com/phwyverysad",
        repos: 40,
        followers: 0,
        stars: 0,
        contributions: {
          total: 1032,                  // "1,032 contributions in the last year"
          start: "2025-12-21",
          end: "2026-12-19",
          // 53 weeks × 7 days (Sun → Sat), one digit per day: 0–4 intensity
          levels: "00000000000122111001101000000000010010021100101000121000000000000311101000000100000000001002100000010004000000000000031212100000000000000000011000101100001110100000000000412021101000000000000000000010010000010000000000000001110100011000101000000100001102200002100000000000000310111011100000000000001100011210000010000000000000032012000011010000000000110101001102001000"
        }
      }
    ],

    // Language / tooling icons (was the crypto row) — icons only, hover shows
    // the language name. Set `address` on an entry to turn it back into a
    // click-to-copy button.
    socials: [
      { platform: "rust",       label: "Rust" },
      { platform: "c",          label: "C" },
      { platform: "cpp",        label: "C++" },
      { platform: "csharp",     label: "C#" },
      { platform: "go",         label: "Go" },
      { platform: "java",       label: "Java" },
      { platform: "python",     label: "Python" },
      { platform: "typescript", label: "TypeScript" },
      { platform: "powershell", label: "PowerShell" },
      { platform: "batch",      label: "Batch script" }
    ]
  },

  /* ------------------------------------------------------------------ music */
  music: {
    autoplay: true,          // try to start the track as soon as the page opens
    startMuted: false,       // audible by default; if the browser blocks sound
                             // autoplay, the first click/key starts it (hint toast)
    blockedHint: "Click anywhere to play music",
    volume: 80,              // 0–100
    loop: true,
    cover: "assets/img/cover.jpg",   // cover art — empty → gradient placeholder
    track: {
      title: "crush",
      artist: "2hollis",
      src: "assets/music/crush.mp3",
      duration: 146.308934
    },
    /* Synced lyrics: { t: seconds, text: "..." } — LRC timings from the
       original track. An empty text renders as the note glyph. */
    lyrics: [
      { t: 0.73, text: "Everything I do, every single move" },
      { t: 2.71, text: "Every single time I've ever thought of you" },
      { t: 5.44, text: "You make one turn into two, war into a truce" },
      { t: 8.78, text: "I'm so embarrassed, but I gotta tell the truth" },
      { t: 12.10, text: "I got a crush on you, do you crush on me too?" },
      { t: 15.38, text: "Thinkin' of you everywhere, your house, my house, the car or in my room" },
      { t: 18.38, text: "I got a crush on you, do you crush on me too?" },
      { t: 21.85, text: "Every single thing I make, say think or do towards you" },
      { t: 25.74, text: "You (you), you, you, you (you)" },
      { t: 27.39, text: "You, you, you (you), you, you, you (you), you" },
      { t: 31.04, text: "I got a crush on you (you, you, you, you, you, you)" },
      { t: 34.71, text: "Do you crush on me too? (You, you, you, you, you, you, you, you, you)" },
      { t: 38.79, text: "I thought I was in it (crush on you)" },
      { t: 41.75, text: "I thought I was in it, but I changed my mind (crush on you, do you crush on me too?)" },
      { t: 45.72, text: "I changed my mind, I changed my mind (crush on you, do you crush on me too?)" },
      { t: 48.92, text: "Crush on you" },
      { t: 52.54, text: "Try to dig my grave (ooh), it gets so hard" },
      { t: 59.98, text: "It, it, it gets hard, it gets so fucking hard" },
      { t: 65.35, text: "Wake up, repeat, ah, uh, uh, wake and repeat, ah" },
      { t: 71.09, text: "E-every day the same, all white, red, red" },
      { t: 75.54, text: "I got a crush on you, do you crush on me too?" },
      { t: 78.84, text: "Thinking of you everywhere, your house, my house, the car or in my room" },
      { t: 81.89, text: "I got a crush on you, do you crush on me too?" },
      { t: 85.49, text: "Every single thing I make, say think or do towards you" },
      { t: 88.25, text: "I got a crush on you, do you crush on me too? (You, you, you, you)" },
      { t: 91.54, text: "Thinkin' of you everywhere, your house, my house, the car or in my room (you, you, you, you)" },
      { t: 94.71, text: "I got a crush on you, do you crush on me too? (You, you, you, you)" },
      { t: 98.03, text: "Every single thing I make, say think or do towards you" },
      { t: 102.26, text: "You, you, you, you (you, you, y-you)" },
      { t: 104.25, text: "I got a crush, crush, crush, crush, crush (do you crush on me too?)" },
      { t: 107.35, text: "I got a cru- (ah), you, you, you" },
      { t: 110.60, text: "I got a crush on you, do you crush on me too? (You, you)" },
      { t: 113.96, text: "Every single thing I make, say think, or do towards you (you, you, you)" },
      { t: 121.00, text: "Everything I do, every single move" },
      { t: 123.49, text: "Every single time I've ever thought of you" },
      { t: 126.26, text: "You make one turn into two, war into a truce" },
      { t: 129.48, text: "I'm so embarrassed, but I gotta tell the truth" },
      { t: 132.77, text: "I got a cr-" },
      { t: 139.12, text: "Crush on you" },
      { t: 142.12, text: "Crush on you" },
      { t: 145.17, text: "You, you" },
      { t: 145.26, text: "" }
    ]
  },

  /* --------------------------------------------------------------- sections */
  sections: [
    { id: "main",         type: "profile",      label: "Main profile" },
    { id: "anime",        type: "anime",        label: "Anime" },
    { id: "audio-player", type: "audio-player", label: "Audio Player" }
  ],

  anime: {
    title: "Anime",
    description: "animes i watched.",
    perPage: 4,
    // section_settings.auto_scroll_enabled: true, time_per_page: 3 — the anime
    // pages auto-advance every 3 s while the Anime section is active (desktop,
    // no reduced-motion), like halo.rip/rez.
    autoRotate: true,
    rotateMs: 3000,
    items: [
      { title: "Sono Bisque Doll wa Koi wo Suru Season 2", score: 82, year: 2025, format: "TV",  url: "https://anilist.co/anime/154768", cover: "assets/img/anime/01-sono-bisque-doll-s2.jpg" },
      { title: "Sono Bisque Doll wa Koi wo Suru",          score: 80, year: 2022, format: "TV",  url: "https://anilist.co/anime/132405", cover: "assets/img/anime/02-sono-bisque-doll.jpg" },
      { title: "Mirai Nikki",                              score: 69, year: 2011, format: "TV",  url: "https://anilist.co/anime/10620",  cover: "assets/img/anime/03-mirai-nikki.png" },
      { title: "Mirai Nikki OVA",                          score: 66, year: 2010, format: "OVA", url: "https://anilist.co/anime/8460",   cover: "assets/img/anime/04-mirai-nikki-ova.png" },
      { title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e",                    score: 76, year: 2017, format: "TV", url: "https://anilist.co/anime/98659",  cover: "assets/img/anime/05-cote-s1.jpg" },
      { title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 3rd Season",         score: 78, year: 2024, format: "TV", url: "https://anilist.co/anime/146066", cover: "assets/img/anime/06-cote-s3.jpg" },
      { title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 4th Season 2-nensei-hen Ichi Gakki", score: 78, year: 2026, format: "TV", url: "https://anilist.co/anime/180745", cover: "assets/img/anime/07-cote-s4.png" },
      { title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 5th Season",         score: null, year: null, format: "TV", url: "https://anilist.co/anime/213477", cover: "assets/img/anime/08-cote-s5.jpg" },
      { title: "NARUTO",                 score: 80, year: 2002, format: "TV", url: "https://anilist.co/anime/20",     cover: "assets/img/anime/09-naruto.jpg" },
      { title: "BLEACH",                 score: 79, year: 2004, format: "TV", url: "https://anilist.co/anime/269",    cover: "assets/img/anime/10-bleach.png" },
      { title: "Jujutsu Kaisen",         score: 84, year: 2020, format: "TV", url: "https://anilist.co/anime/113415", cover: "assets/img/anime/11-jujutsu-kaisen.jpg" },
      { title: "Tensei Shitara Slime Datta Ken", score: 80, year: 2018, format: "TV", url: "https://anilist.co/anime/101280", cover: "assets/img/anime/12-tensura.jpg" }
    ]
  },

  audioPlayer: {
    title: "Audio Player"
  },

  /* --------------------------------------------------------------- settings */
  settings: {
    // "snap" = halo.rip/rez behaviour: one wheel notch / key press glides to the
    // next section (1200 ms easeOutExpo) and free scrolls settle onto the
    // nearest section; "free" = ordinary scrolling.
    sectionLayout: "snap",
    // Tab title — typed forward, held, deleted back, held, looped
    tabTitle: "@qq",
    navigator: true,                       // right-side section dots
    indicator: { text: "Scroll for more", icon: "arrow-down" },
    // Original preview settings had auto_scroll_enabled: true, time_per_page: 3
    // (advance to the next section automatically). Off by default; flip to true
    // to get that preview behaviour.
    autoScroll: { enabled: false, secondsPerPage: 3 },
    backgroundVideo: "assets/video/background.mp4",  // looping video behind the page
    backgroundEffect: "old-tv",            // "old-tv" | "none"
    cursor: { enabled: true, image: "assets/img/cursor.png", effect: "spark-trail", color: "#FFFFFF" },

    // Click-to-enter screen (premium_customize.enterScreen)
    // Off by default → opening the page lands straight on the profile.
    // Set enabled: true to bring the "-.-" click-to-enter screen back.
    // animation: "fade" | "vertical-split" | "horizontal-split" | "slide-up/down/left/right"
    enterScreen: {
      enabled: false,
      text: "-.-",
      animation: "vertical-split",
      duration: 1205,
      accentColor: "#000000",
      accentOpacity: 27,                   // % — 100 = solid black screen
      accentBlur: 0,                       // px backdrop blur behind the accent
      textColor: "#FFFFFF"
    },

    // Profile intro after the enter screen (premium_customize.profileAnimation)
    // type: "reveal" (staggered parts) | "fade" | "pop" | "float-up" | "bloom-in" | "focus-in" | "elastic" | "motion-blur" | "card-deal" | "sweep-reveal"
    profileAnimation: { enabled: true, type: "reveal", duration: 676 },
    comments: { count: 0, enabled: true },
    premiumBorders: true                   // rotating conic borders
  }
};
