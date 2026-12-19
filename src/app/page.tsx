import { HUD } from "@/components/HUD";
import { BackgroundScene } from "@/components/BackgroundScene";
import { Hero } from "@/sections/Hero";
import { Work } from "@/sections/Work";
import { Gallery } from "@/sections/Gallery";
import { RoomSection } from "@/sections/RoomSection";
import { Vault } from "@/sections/Vault";
import { Contact } from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <BackgroundScene />
      <HUD />
      <main className="relative z-10">
        <Hero />
        <Work />
        <Gallery />
        <RoomSection />
        <Vault />
        <Contact />
      </main>
    </>
  );
}
