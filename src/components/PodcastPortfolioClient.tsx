"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { PODCAST_SETUPS, WHATSAPP_MESSAGES } from "@/data/studioData";
import { Lightbox, LightboxItem } from "@/components/Lightbox";

export function PodcastPortfolioClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      PODCAST_SETUPS.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        src: item.src,
        width: item.width,
        height: item.height,
        eyebrow: "Podcast & Recording Setup",
        whatsappMessage: WHATSAPP_MESSAGES.podcast,
      })),
    []
  );

  const wideSetups = PODCAST_SETUPS.slice(0, 3);
  const soloSetups = PODCAST_SETUPS.slice(3);

  return (
    <>
      {/* Wide Duo & Interview Configurations */}
      <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group block w-full overflow-hidden border border-[#C0C0C0]/18 bg-[#222222] text-left"
            aria-label={`View ${wideSetups[0].title}`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                quality={90}
                src={wideSetups[0].src}
                alt={wideSetups[0].title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#C0C0C0]/15 px-6 py-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C0C0C0]">
                  Two-Person Lounge
                </span>
                <h2 className="font-editorial mt-1 text-2xl text-[#F2F2F2] sm:text-3xl">
                  {wideSetups[0].title}
                </h2>
                <p className="mt-1 text-xs text-[#C0C0C0]/85">
                  {wideSetups[0].subtitle}
                </p>
              </div>
              <Expand className="hidden h-4 w-4 shrink-0 text-[#C0C0C0] sm:block" />
            </div>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-col sm:gap-8 lg:col-span-5">
          {wideSetups.slice(1).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx + 1)}
              className="group block w-full overflow-hidden border border-[#C0C0C0]/18 bg-[#222222] text-left"
              aria-label={`View ${item.title}`}
            >
              <div className="relative aspect-square sm:aspect-[16/9] w-full overflow-hidden">
                <Image
                  quality={90}
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#C0C0C0]/15 px-3 py-3 sm:px-5 sm:py-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C0C0C0]">
                    Duo Setup
                  </span>
                  <h2 className="font-editorial mt-0.5 text-sm text-[#F2F2F2] sm:text-2xl">
                    {item.title}
                  </h2>
                </div>
                <Expand className="hidden h-4 w-4 shrink-0 text-[#C0C0C0] sm:block" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Solo Host, Boom Arm & Gobo Lighting Configurations */}
      <div className="mt-10 border-t border-[#C0C0C0]/18 pt-8 sm:mt-16 sm:pt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C0C0C0]">
              Solo &amp; Atmospheric Framing
            </p>
            <h2 className="font-editorial mt-2 text-3xl text-[#F2F2F2] sm:text-4xl">
              Gobo Light, Colour &amp; Boom Arm Setups
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#C0C0C0]/75">
            Click any frame to inspect
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {soloSetups.map((item, idx) => {
            const spanClass =
              idx % 3 === 0 ? "lg:col-span-5" : idx % 3 === 1 ? "lg:col-span-4" : "lg:col-span-3";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx + 3)}
                className={`${spanClass} group block w-full self-start text-left sm:self-auto`}
                aria-label={`View ${item.title}`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C0C0C0]/18 bg-[#1D1D1D]">
                  <Image
                    quality={90}
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 35vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#2A2A2A]/80 text-[#F2F2F2] opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="font-editorial mt-2 text-sm text-[#F2F2F2] sm:mt-3 sm:text-2xl group-hover:text-[#C0C0C0]">
                  {item.title}
                </h3>
                <p className="mt-1 hidden text-xs leading-relaxed text-[#C0C0C0]/85 sm:block">
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>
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
