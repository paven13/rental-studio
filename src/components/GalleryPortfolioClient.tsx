"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { WHATSAPP_MESSAGES } from "@/data/studioData";
import { Lightbox, LightboxItem } from "@/components/Lightbox";

const GALLERY_FRAMES: (LightboxItem & { span: string; aspect: string })[] = [
  {
    id: "gal-1",
    title: "Floral Stories — Peony & Lotus Set",
    subtitle: "Full-length coral floral backdrop inside Air Studios.",
    src: "/images/backdrops/01-floral-stories.jpg",
    width: 466,
    height: 506,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Floral Stories"),
    span: "lg:col-span-5",
    aspect: "aspect-[4/4.6]",
  },
  {
    id: "gal-2",
    title: "Tufted Leather Sofa & Window Light",
    subtitle: "Deep espresso sofa styled against crimson backdrop.",
    src: "/images/props/07-leather-sofa.jpg",
    width: 445,
    height: 281,
    eyebrow: "Studio Prop",
    whatsappMessage: WHATSAPP_MESSAGES.general,
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    id: "gal-3",
    title: "Traditional Elegance — Festive Setup",
    subtitle: "Golden jaali screens with marigold garlands.",
    src: "/images/backdrops/05-traditional-elegance.jpg",
    width: 467,
    height: 553,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Traditional Elegance"),
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-4",
    title: "Crimson Solo Host + Boom Arm",
    subtitle: "Cane armchair with radial gobo light and boom arm.",
    src: "/images/podcast/08-crimson-mic-solo.jpg",
    width: 219,
    height: 277,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-5",
    title: "Floral Romance Arch",
    subtitle: "Soft ivory floral arch with pampas plumes and peacock accents.",
    src: "/images/backdrops/06-floral-romance.jpg",
    width: 467,
    height: 529,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Floral Romance"),
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-6",
    title: "Crimson Interview Pairing",
    subtitle: "Dual cane-back armchairs for two-person interviews.",
    src: "/images/podcast/06-crimson-duo-cane.jpg",
    width: 451,
    height: 269,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    id: "gal-7",
    title: "Golden Drapes",
    subtitle: "Warm amber pleated curtain backdrop.",
    src: "/images/backdrops/12-golden-drapes.jpg",
    width: 467,
    height: 520,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Golden Drapes"),
    span: "lg:col-span-5",
    aspect: "aspect-[4/4.5]",
  },
  {
    id: "gal-8",
    title: "Sunlit Blinds Minimalist",
    subtitle: "Diagonal blind-shadow lighting across warm plaster texture.",
    src: "/images/podcast/11-warm-blinds-solo.jpg",
    width: 247,
    height: 277,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    span: "lg:col-span-6",
    aspect: "aspect-[16/11]",
  },
  {
    id: "gal-9",
    title: "Warm Minimal Duo",
    subtitle: "Elevated bar stools against neutral textured backdrop.",
    src: "/images/podcast/05-warm-duo-stools.jpg",
    width: 451,
    height: 281,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    span: "lg:col-span-6",
    aspect: "aspect-[16/11]",
  },
];

export function GalleryPortfolioClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {GALLERY_FRAMES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            aria-label={`Open ${item.title} in gallery lightbox`}
            className={`${item.span} group relative overflow-hidden border border-[#C0C0C0]/15 bg-[#222222] text-left`}
          >
            <div className={`relative w-full overflow-hidden ${item.aspect}`}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1D]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#2A2A2A]/90 text-[#F2F2F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#F2F2F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#C0C0C0]">
                  {item.eyebrow}
                </p>
                <p className="font-editorial text-xl font-medium">
                  {item.title}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        items={GALLERY_FRAMES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
