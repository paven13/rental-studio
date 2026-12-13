"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { WHATSAPP_MESSAGES } from "@/data/studioData";
import { Lightbox, LightboxItem } from "@/components/Lightbox";

type GalleryGroup = "Backdrops & Props" | "Studio Setup";

const GALLERY_GROUPS: GalleryGroup[] = ["Backdrops & Props", "Studio Setup"];

// Row layouts on the 12-col grid: 7+5 rows use 16/10 + 8/7 so heights match,
// 4+4+4 rows use 4/4.8, 6+6 rows use 16/11.
const GALLERY_FRAMES: (LightboxItem & {
  group: GalleryGroup;
  span: string;
  aspect: string;
})[] = [
  // ── Backdrops & Props ──
  {
    id: "gal-bp-1",
    title: "Tufted Leather Sofa & Window Light",
    subtitle: "Deep espresso sofa styled against crimson backdrop.",
    src: "/images/props/07-leather-sofa.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Studio Prop",
    whatsappMessage: WHATSAPP_MESSAGES.general,
    group: "Backdrops & Props",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    id: "gal-bp-2",
    title: "Floral Stories — Peony & Lotus Set",
    subtitle: "Full-length coral floral backdrop inside Air Studios.",
    src: "/images/backdrops/01-floral-stories.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Floral Stories"),
    group: "Backdrops & Props",
    span: "lg:col-span-5",
    aspect: "aspect-[8/7]",
  },
  {
    id: "gal-bp-3",
    title: "Traditional Elegance — Festive Setup",
    subtitle: "Golden jaali screens with marigold garlands.",
    src: "/images/backdrops/05-traditional-elegance.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Traditional Elegance"),
    group: "Backdrops & Props",
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-bp-4",
    title: "Floral Romance Arch",
    subtitle: "Soft ivory floral arch with pampas plumes and peacock accents.",
    src: "/images/backdrops/06-floral-romance.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Floral Romance"),
    group: "Backdrops & Props",
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-bp-5",
    title: "Vintage Payphone",
    subtitle: "Retro yellow coin telephone, a playful statement prop.",
    src: "/images/props/09-vintage-payphone.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Studio Prop",
    whatsappMessage: WHATSAPP_MESSAGES.general,
    group: "Backdrops & Props",
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-bp-6",
    title: "Golden Drapes",
    subtitle: "Warm amber pleated curtain backdrop.",
    src: "/images/backdrops/12-golden-drapes.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Backdrop",
    whatsappMessage: WHATSAPP_MESSAGES.backdrop("Golden Drapes"),
    group: "Backdrops & Props",
    span: "lg:col-span-6",
    aspect: "aspect-[16/11]",
  },
  {
    id: "gal-bp-7",
    title: "Diamond Book Shelf",
    subtitle: "Geometric wooden shelf for styled lifestyle frames.",
    src: "/images/props/10-diamond-shelf.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Studio Prop",
    whatsappMessage: WHATSAPP_MESSAGES.general,
    group: "Backdrops & Props",
    span: "lg:col-span-6",
    aspect: "aspect-[16/11]",
  },
  // ── Studio Setup ──
  {
    id: "gal-ss-1",
    title: "The Studio Floor",
    subtitle: "Multiple backdrops rigged side by side, ready to shoot.",
    src: "/images/gallery/studio-floor-wide.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Studio Setup",
    whatsappMessage: WHATSAPP_MESSAGES.general,
    group: "Studio Setup",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    id: "gal-ss-2",
    title: "Lighting Rig",
    subtitle: "Softboxes and parabolic modifiers on the main floor.",
    src: "/images/gallery/lighting-setup.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Studio Setup",
    whatsappMessage: WHATSAPP_MESSAGES.photoshoot,
    group: "Studio Setup",
    span: "lg:col-span-5",
    aspect: "aspect-[8/7]",
  },
  {
    id: "gal-ss-3",
    title: "Crimson Interview Desk",
    subtitle: "Two-seat desk under a floral crimson gobo.",
    src: "/images/podcast/08-crimson-desk-duo.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    group: "Studio Setup",
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-ss-4",
    title: "Sunlit Blinds Minimalist",
    subtitle: "Diagonal blind-shadow lighting across warm plaster texture.",
    src: "/images/podcast/11-warm-blinds-solo.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    group: "Studio Setup",
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-ss-5",
    title: "Warm Minimal Duo",
    subtitle: "Elevated bar stools against neutral textured backdrop.",
    src: "/images/podcast/05-warm-duo-stools.jpg",
    width: 1707,
    height: 2560,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    group: "Studio Setup",
    span: "lg:col-span-4",
    aspect: "aspect-[4/4.8]",
  },
  {
    id: "gal-ss-6",
    title: "Tree Mural Lounge",
    subtitle: "Two-seat lounge in front of the tree mural backdrop.",
    src: "/images/gallery/tree-lounge-wide.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    group: "Studio Setup",
    span: "lg:col-span-6",
    aspect: "aspect-[16/11]",
  },
  {
    id: "gal-ss-7",
    title: "Crimson Interview Pairing",
    subtitle: "Dual cane-back armchairs for two-person interviews.",
    src: "/images/podcast/06-crimson-duo-cane.jpg",
    width: 2560,
    height: 1707,
    eyebrow: "Podcast",
    whatsappMessage: WHATSAPP_MESSAGES.podcast,
    group: "Studio Setup",
    span: "lg:col-span-6",
    aspect: "aspect-[16/11]",
  },
];

// Phones: the 16/10 frames run full width, everything else pairs up as squares.
const PHONE_ASPECT: Record<string, string> = {
  "aspect-[16/10]": "aspect-[16/10]",
  "aspect-[8/7]": "aspect-square sm:aspect-[8/7]",
  "aspect-[4/4.8]": "aspect-square sm:aspect-[4/4.8]",
  "aspect-[16/11]": "aspect-square sm:aspect-[16/11]",
};

export function GalleryPortfolioClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {GALLERY_GROUPS.map((group) => (
        <section key={group} className="mt-10 first:mt-8 sm:mt-14 sm:first:mt-12">
          <div className="flex items-baseline justify-between border-b border-[#474746] pb-4">
            <h2 className="font-editorial text-2xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
              {group}
              <span className="text-[#E10600]">.</span>
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
            {GALLERY_FRAMES.map((item, idx) =>
              item.group !== group ? null : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in gallery lightbox`}
                  className={`${item.span} ${item.aspect === "aspect-[16/10]" ? "col-span-2 sm:col-span-1" : ""} group relative overflow-hidden border border-[#C0C0C0]/15 bg-[#222222] text-left`}
                >
                  <div className={`relative w-full overflow-hidden ${PHONE_ASPECT[item.aspect]}`}>
                    <Image
                      quality={90}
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
              ),
            )}
          </div>
        </section>
      ))}

      <Lightbox
        items={GALLERY_FRAMES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
