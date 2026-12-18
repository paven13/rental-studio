import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageCta } from "@/components/PageCta";
import { PropsCatalogueClient } from "@/components/PropsCatalogueClient";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/data/studioData";

export const metadata: Metadata = {
  title: "Props & Furniture",
  description:
    "Explore seating, sofas, cane armchairs, plants, geometric shelves, floor lamps, rugs, and decorative props available at Air Studios Rental Space in Salem.",
};

export default function PropsPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-[#474746] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
              THE PROP COLLECTION
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold uppercase text-balance leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl">
              An Affair of Aesthetics<span className="text-[#E10600]">.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              It&apos;s the little details that make the frame! Explore our
              collection of statement furniture, stylish seating, botanical
              accents, decorative pieces and character props. Mix, match and style
              your scene to create a look that&apos;s entirely your own.
            </p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.props)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#E10600] sm:inline-flex sm:w-auto px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Enquire About Props</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <PropsCatalogueClient />

        <PageCta
          eyebrow="Picked your props?"
          title="Let's Make It Picture Perfect."
          label="Book Your Slot"
          message={WHATSAPP_MESSAGES.general}
        />
      </div>
    </div>
  );
}
