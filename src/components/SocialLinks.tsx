import { site, telegramLink } from "@/content/site";

// Round icon links to the café's social pages. Only the ones that have a link
// in src/content/site.ts are shown, so there is never a button that goes
// nowhere.

const ICONS = {
  Telegram: <path d="M20 5L3.5 11.5l5 2 2 5.5 3-4 4.5 3L20 5z" />,
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M16.5 7.5h.01" />
    </>
  ),
  Facebook: <path d="M14 8.5V7a2 2 0 012-2h1.5M14 20v-8m-3 0h6" />,
  TikTok: (
    <path d="M13 4v10.5a3.5 3.5 0 11-3.5-3.500M13 4c.5 2.5 2.5 4.5 5 4.5" />
  ),
};

export default function SocialLinks({ className }: { className?: string }) {
  const links = [
    { label: "Telegram" as const, href: telegramLink() },
    { label: "Instagram" as const, href: site.socials.instagram },
    { label: "Facebook" as const, href: site.socials.facebook },
    { label: "TikTok" as const, href: site.socials.tiktok },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <div className={className} style={{ display: "flex", gap: 8 }}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${site.name} on ${link.label}`}
          className="icon-btn icon-btn-outline"
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {ICONS[link.label]}
          </svg>
        </a>
      ))}
    </div>
  );
}
