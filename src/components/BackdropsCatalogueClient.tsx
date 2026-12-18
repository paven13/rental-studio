"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand, ArrowUpRight } from "lucide-react";
import {
  BACKDROPS,
  BackdropCategory,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/data/studioData";
import { Lightbox, LightboxItem } from "@/components/Lightbox";

const CATEGORIES: BackdropCategory[] = [
  "All",
  "Floral & Botanical",
  "Textured & Minimal",
  "Drapes & Architectural",
];

export function BackdropsCatalogueClient() {
  const [activeCategory, setActiveCategory] = useState<BackdropCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return BACKDROPS;
    return BACKDROPS.filter((b) => b.category === activeCategory);
  }, [activeCategory]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filtered.map((b) => ({
        id: b.id,
        title: b.label,
        subtitle: b.description,
        src: b.src,
        width: b.width,
        height: b.height,
        eyebrow: b.category,
        whatsappMessage: WHATSAPP_MESSAGES.backdrop(b.label),
      })),
    [filtered]
  );

  return (
    <>
      {/* Sharp Filter Bar */}
      <div className="mt-10 flex flex-col justify-between gap-4 border-y border-[#474746] py-5 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter backdrops by style"
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`font-tech px-3.5 py-2.5 text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 sm:px-4 sm:py-2 ${
                  isActive
                    ? "bg-[#E10600] text-white"
                    : "border border-[#474746] bg-[#2A2A2A] text-[#C0C0C0] hover:border-[#C0C0C0] hover:text-[#F5F5F5]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]/80">
          CLICK TO INSPECT
        </p>
      </div>

      {/* Minimal Photographic Grid */}
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-12 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-12">
        {filtered.map((item, idx) => {
          const spanClass =
            activeCategory === "All"
              ? idx % 5 === 0
                ? "lg:col-span-6"
                : idx % 5 === 1
                ? "lg:col-span-6"
                : "lg:col-span-4"
              : "lg:col-span-4";

          const aspectClass =
            activeCategory === "All" && (idx % 5 === 0 || idx % 5 === 1)
              ? "aspect-[3/4] sm:aspect-[4/3.6]"
              : "aspect-[3/4] sm:aspect-[4/4.8]";

          return (
            <article key={item.id} className={`${spanClass} group`}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full overflow-hidden border border-[#474746] bg-[#2A2A2A] text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E10600]"
                aria-label={`View ${item.label} in lightbox`}
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  <Image
                    quality={90}
                    src={item.src}
                    alt={`${item.label} studio backdrop at Air Studios Salem`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#1C1C1C]/85 text-[#F5F5F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-3.5 flex flex-col gap-1 border-b border-[#474746]/80 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div>
                  <span className="font-tech text-[9px] uppercase tracking-[0.12em] text-[#C0C0C0] sm:text-[11px] sm:tracking-[0.16em]">
                    {item.category}
                  </span>
                  <h2 className="font-editorial mt-0.5 text-sm font-semibold sm:text-2xl uppercase tracking-[-0.01em] text-[#F5F5F5] group-hover:text-[#E10600]">
                    {item.label}
                  </h2>
                </div>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.backdrop(item.label))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-tech inline-flex shrink-0 items-center gap-1 text-[12px] uppercase tracking-[0.14em] text-[#E10600] transition-colors hover:text-[#F5F5F5]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
