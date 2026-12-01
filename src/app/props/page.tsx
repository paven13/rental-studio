import type { Metadata } from "next";
import { PropsCatalogueClient } from "@/components/PropsCatalogueClient";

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
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
              PROPS &amp; FURNITURE // 13 ITEMS
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
              Studio Details<span className="text-[#E10600]">.</span>
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base lg:col-span-5">
            Seating, botanical accents, geometric shelving, lamps, rugs, and
            character props photographed in-studio—ready to pair with any
            backdrop.
          </p>
        </div>

        <PropsCatalogueClient />
      </div>
    </div>
  );
}
