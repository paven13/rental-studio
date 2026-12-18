import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageCta } from "@/components/PageCta";
import { BackdropsCatalogueClient } from "@/components/BackdropsCatalogueClient";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/data/studioData";

export const metadata: Metadata = {
  title: "Backdrop Collection",
  description:
    "Browse creative photography backdrops at Air Studios Rental Space in Salem—floral, textured, draped, and minimal sweeps ready for your shoot.",
};

export default function BackdropsPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-tech text-[13px] uppercase tracking-[0.2em] text-[#E10600]">
              THE BACKDROP COLLECTION
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold uppercase text-balance leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl">
              Curated Spaces for Every Occasion<span className="text-[#E10600]">.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              One space, countless ways to create! From timeless elegance to
              eye-catching setups, explore our unique backdrops, each offering a
              fresh perspective for your next shoot. Find the setting that brings
              your creative vision to life.
            </p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.backdrops)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#E10600] sm:inline-flex sm:w-auto px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Enquire About Backdrops</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <BackdropsCatalogueClient />

        <PageCta
          eyebrow="Found your backdrop?"
          title="Let's Set Your Scene."
          label="Book Your Slot"
          message={WHATSAPP_MESSAGES.photoshoot}
        />
      </div>
    </div>
  );
}
