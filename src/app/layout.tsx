import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "@/styles/shared.css";

// Outfit for headings, Inter for everything else.
// Used through --font-display and --font-body in src/styles/shared.css.
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sweet World | Artisan chocolate and coffee in Addis Ababa",
  description:
    "Sweet World is a chocolate and coffee café at Flamingo, Addis Ababa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Tells Next.js the page scrolls smoothly (set in shared.css)
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
