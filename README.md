# Sweet World website

The website for Sweet World, a chocolate and coffee café at Flamingo, Addis Ababa.
It is the "Daylight" design the client chose, set up as a Next.js project so each
person can work in their own files.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Before you push, run `npm run lint` and `npm run build`. Both must pass.

## Where things are

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | The homepage. It only lists the sections in order. |
| `src/app/menu/` | The full menu page, at `/menu`. |
| `src/ordering/` | Everything for ordering: the item list, the item card, the cart and the "Order on Telegram" message. |
| `src/sections/<Name>/` | One folder per homepage section: `<Name>.tsx` and its own `<Name>.module.css`. |
| `src/styles/shared.css` | The shared look: colours, fonts, buttons, cards. |
| `src/content/site.ts` | The café's real information: motto, hours, phone, Telegram, address, hero photos. |
| `src/components/` | The logo, icons and social links that more than one section uses. |
| `src/app/layout.tsx` | Page title and fonts. |
| `public/img/` | Photos. Use them as `/img/<file>`. |

Homepage sections, top to bottom:

| Section | Folder | Heading on the page |
| --- | --- | --- |
| Announcement bar | `AnnouncementBar` | "Open today · [opening hours]" |
| Navigation bar | `Header` | Menu, Shop, Our story, Locations, Contact |
| Hero | `Hero` | "Sweet World", the motto, rotating photos |
| Info strip | `InfoStrip` | Rating, branch, hours, delivery |
| Menu preview | `MenuPreview` | "What people come back for" |
| Our story | `Story` | "Two seeds, one counter" |
| Gallery | `Gallery` | "Warm light, leather booths, a marble counter" |
| Locations | `Locations` | "Find us in Addis Ababa" |
| Shop | `Shop` | "Take the shelves home" |
| Contact Us | `Contact` | "Say hello" |
| Footer | `Footer` | Bottom of the page |

Who owns which section is on the "Who owns what" tab of the task sheet.

## Rules

1. Only edit your own section folders.
2. `src/styles/shared.css`, `src/app/page.tsx`, `src/app/layout.tsx`,
   `src/content/` and `src/components/` are shared. Only Eyob changes them. Ask him if you need a
   new colour, button style or icon.
3. In your section's CSS, use the shared tokens (`var(--brand)`, `var(--ink)`, …)
   and classes (`btn`, `card`, `chip`, `eyebrow`, `section-title`, …) instead of
   writing new colours or button styles.
4. Anything in `[square brackets]` is placeholder text waiting for the client's
   real content.
5. Backend and admin code goes in its own folders (for example `src/app/admin/`
   and `src/app/api/`), never inside `src/sections/`.
