// The homepage: one file per section, in the order they appear on the page.
// To change a section, edit its folder in src/sections/. Ask Eyob before
// changing this file or src/styles/shared.css.

import AnnouncementBar from "@/sections/AnnouncementBar/AnnouncementBar";
import Header from "@/sections/Header/Header";
import Hero from "@/sections/Hero/Hero";
import InfoStrip from "@/sections/InfoStrip/InfoStrip";
import MenuPreview from "@/sections/MenuPreview/MenuPreview";
import Story from "@/sections/Story/Story";
import Gallery from "@/sections/Gallery/Gallery";
import Locations from "@/sections/Locations/Locations";
import Shop from "@/sections/Shop/Shop";
import Contact from "@/sections/Contact/Contact";
import Footer from "@/sections/Footer/Footer";
import Cart from "@/ordering/Cart";
import { getItems } from "@/ordering/items";

export default async function HomePage() {
  const items = await getItems();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <InfoStrip />
        <MenuPreview />
        <Story />
        <Gallery />
        <Locations />
        <Shop />
        <Contact />
      </main>
      <Footer />
      <Cart items={items} />
    </>
  );
}
