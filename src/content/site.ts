// The café's real information, in one place.
//
// Every information section on the homepage reads from this file, so when the
// client sends the real content it only has to be typed in here.
//
// Text in [square brackets] is a placeholder. An empty string ("") means "we
// don't have this yet": the site then shows a placeholder or hides the link,
// so nothing on the page ever points to a made-up phone number or account.

export const site = {
  name: "Sweet World",
  // The short motto shown in the hero, under the name.
  motto: "Chocolate made slowly. Coffee poured warm.",
  tagline: "Artisan chocolate and coffee · Addis Ababa",

  // Phone in international format, no spaces, e.g. "+251911234567".
  phone: "",
  // Telegram username without the @, e.g. "sweetworldaddis".
  telegram: "",
  email: "",

  // Full links to the café's pages. Leave "" for any they don't have.
  socials: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },

  // Shown in the announcement bar and the info strip.
  hoursToday: "[opening hours]",
  delivery: "[delivery terms]",
};

// Photos that rotate in the hero. 3–4 large landscape photos work best
// (at least 1920px wide). `position` picks which part stays visible when the
// photo is cropped, as "left% top%".
export const heroPhotos = [
  {
    src: "/img/counter.jpg",
    alt: "Marble counter under hexagonal lights with arched, backlit shelves",
    position: "45% 50%",
  },
  {
    src: "/img/pastries.jpg",
    alt: "Artisan chocolate bar, broken pieces and coffee beans on marble",
    position: "50% 55%",
  },
  {
    src: "/img/shelves.jpg",
    alt: "Backlit shelves stocked with chocolate products",
    position: "60% 50%",
  },
  {
    src: "/img/booth.jpg",
    alt: "Tan leather booth seating with plants and a marble counter",
    position: "50% 60%",
  },
];

export type Branch = {
  name: string;
  address: string;
  // Leave "" to use the café's main phone number above.
  phone: string;
  photo: string;
  photoAlt: string;
  // Latitude and longitude, used for the map and the directions button.
  lat: number;
  lng: number;
  hours: { days: string; hours: string }[];
};

// One entry per branch. Add a second entry and the Locations section shows a
// second card by itself.
export const branches: Branch[] = [
  {
    name: "Flamingo",
    address: "[Street address], Flamingo, Addis Ababa",
    phone: "",
    photo: "/img/counter.jpg",
    photoAlt: "The counter at the Flamingo branch",
    lat: 9.0091962,
    lng: 38.7639797,
    hours: [
      { days: "Monday to Friday", hours: "[open] – [close]" },
      { days: "Saturday", hours: "[open] – [close]" },
      { days: "Sunday", hours: "[open] – [close]" },
      { days: "Public holidays", hours: "[holiday hours]" },
    ],
  },
];

// ---------- Helpers ----------

// Link that opens the café's Telegram chat, with `text` already typed in.
// Returns "" until the Telegram username is filled in above.
export function telegramLink(text?: string) {
  if (!site.telegram) return "";
  const base = `https://t.me/${site.telegram}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function directionsLink(branch: Branch) {
  return `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`;
}

export function mapEmbedLink(branch: Branch) {
  return `https://www.google.com/maps?q=${branch.lat},${branch.lng}&z=16&output=embed`;
}
