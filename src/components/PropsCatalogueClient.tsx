"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { PROPS_COLLECTION, WHATSAPP_MESSAGES } from "@/data/studioData";
import { Lightbox, LightboxItem } from "@/components/Lightbox";

export function PropsCatalogueClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      PROPS_COLLECTION.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle,
        src: p.src,
        width: p.width,
        height: p.height,
        eyebrow: "Studio Props & Furniture",
        whatsappMessage: WHATSAPP_MESSAGES.general,
      })),
    []
  );

  const anchorPair = PROPS_COLLECTION.slice(0, 2);
  const restProps = PROPS_COLLECTION.slice(2);

  return (
    <>
      {/* Editorial Anchor Pair */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="group block w-full overflow-hidden border border-[#C0C0C0]/15 bg-[#2A2A2A] text-left lg:col-span-7"
          aria-label={`View ${anchorPair[0].title}`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              quality={90}
              src={anchorPair[0].src}
              alt={anchorPair[0].title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <div>
              <h2 className="font-editorial text-lg text-[#F2F2F2] sm:text-3xl">
                {anchorPair[0].title}
              </h2>
              <p className="mt-1 text-xs text-[#C0C0C0]/85">
                {anchorPair[0].subtitle}
              </p>
            </div>
            <Expand className="h-4 w-4 shrink-0 text-[#E10600]" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setLightboxIndex(1)}
          className="group block w-full overflow-hidden border border-[#C0C0C0]/15 bg-[#2A2A2A] text-left lg:col-span-5"
          aria-label={`View ${anchorPair[1].title}`}
        >
          <div className="relative aspect-[16/11] w-full overflow-hidden">
            <Image
              quality={90}
              src={anchorPair[1].src}
              alt={anchorPair[1].title}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <div>
              <h2 className="font-editorial text-lg text-[#F2F2F2] sm:text-2xl">
                {anchorPair[1].title}
              </h2>
              <p className="mt-1 text-xs text-[#C0C0C0]/85">
                {anchorPair[1].subtitle}
              </p>
            </div>
            <Expand className="h-4 w-4 shrink-0 text-[#E10600]" />
          </div>
        </button>
      </div>

      {/* Individual Props & Accessories */}
      <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-10 sm:grid-cols-3 lg:grid-cols-12">
        {restProps.map((prop, idx) => {
          const isWide = prop.id === "prop-10";
          const colClass = isWide
            ? "col-span-2 sm:col-span-2 lg:col-span-6"
            : "col-span-1 lg:col-span-3";
          return (
            <button
              key={prop.id}
              type="button"
              onClick={() => setLightboxIndex(idx + 2)}
              className={`${colClass} group block w-full self-start text-left sm:self-auto`}
              aria-label={`View ${prop.title}`}
            >
              <div
                className={`relative w-full overflow-hidden border border-[#C0C0C0]/15 bg-[#2A2A2A] ${
                  isWide ? "aspect-[16/10]" : "aspect-[3/4] sm:aspect-[3/4.6]"
                }`}
              >
                <Image
                  quality={90}
                  src={prop.src}
                  alt={prop.title}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 1024px) 100vw, 48vw"
                      : "(max-width: 640px) 50vw, 24vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#2A2A2A]/75 text-[#F2F2F2] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <h3 className="font-editorial mt-2 text-sm font-medium sm:mt-3 sm:text-xl text-[#F2F2F2] group-hover:text-[#E10600]">
                {prop.title}
              </h3>
              <p className="mt-1 hidden text-xs leading-relaxed text-[#C0C0C0]/85 sm:block">
                {prop.subtitle}
              </p>
            </button>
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
