import type { Metadata } from "next";
import { PageCta } from "@/components/PageCta";
import { GalleryPortfolioClient } from "@/components/GalleryPortfolioClient";
import { WHATSAPP_MESSAGES } from "@/data/studioData";

export const metadata: Metadata = {
  title: "Studio Gallery",
  description:
    "Browse real studio photography from Air Studios Rental Space in Salem—backdrops, props, lighting, and podcast setups.",
};

export default function GalleryPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#474746] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
              GALLERY
            </p>
            <h1 className="font-editorial mt-3 max-w-3xl text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-6xl">
              The Space. The Setups. The Stories<span className="text-[#E10600]">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              Every frame has a story. Every backdrop has a personality. From
              elegant corners to picture-perfect setups, explore the backdrops
              and props that make your ideas come alive. Which setup would you
              choose for your next shoot? Take a look around and find your
              favourite at AIR Studios Rental Space!
            </p>
          </div>
          <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]/80">
            SELECT ANY PHOTOGRAPH TO INSPECT
          </p>
        </div>

        <GalleryPortfolioClient />

        <PageCta
          title="The backdrop caught your eye? Now let's get your shoot on the calendar."
          label="Lock My Shoot Date"
          message={WHATSAPP_MESSAGES.photoshoot}
        />
      </div>
    </div>
  );
}
