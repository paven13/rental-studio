import type { Metadata } from "next";
import { PageCta } from "@/components/PageCta";
import { GalleryPortfolioClient } from "@/components/GalleryPortfolioClient";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/data/studioData";

export const metadata: Metadata = {
  title: "Studio Gallery",
  description:
    "Browse real studio photography from Air Studios Rental Space in Salem—backdrops, props, lighting, and podcast setups.",
};

export default function GalleryPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-[#474746] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
              GALLERY
            </p>
            <h1 className="font-editorial mt-3 max-w-3xl text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-6xl">
              The Space. The Setups. The Stories<span className="text-[#E10600]">.</span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              Every frame has a story. Every backdrop has a personality. From
              elegant corners to picture-perfect setups, explore the backdrops
              and props that make your ideas come alive. Which setup would you
              choose for your next shoot? Take a look around and find your
              favourite at AIR Studios Rental Space!
            </p>
            <p className="font-tech mt-3 text-[11px] uppercase tracking-[0.12em] text-[#C0C0C0]/75">
              Select any photograph to inspect.
            </p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.photoshoot)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#E10600] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500] sm:inline-flex sm:w-auto"
            >
              <span>Enquire About Your Shoot</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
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
