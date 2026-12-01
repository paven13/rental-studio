import type { Metadata } from "next";
import { BackdropsCatalogueClient } from "@/components/BackdropsCatalogueClient";

export const metadata: Metadata = {
  title: "Backdrop Collection",
  description:
    "Browse all 13 creative photography backdrops at Air Studios Rental Space in Salem—floral, textured, draped, and minimal sweeps ready for your shoot.",
};

export default function BackdropsPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
              STUDIO CATALOGUE // 13 BACKDROPS
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
              Backdrops<span className="text-[#E10600]">.</span>
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base lg:col-span-5">
            Every backdrop photographed directly on our Salem studio floor.
            Select any frame to inspect full-size or enquire for your slot.
          </p>
        </div>

        <BackdropsCatalogueClient />
      </div>
    </div>
  );
}
