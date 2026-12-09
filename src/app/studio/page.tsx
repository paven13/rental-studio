import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  FACILITIES,
  STUDIO_INFO,
  USE_CASES,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/data/studioData";

export const metadata: Metadata = {
  title: "The Studio & Facilities",
  description:
    "Explore Air Studios Rental Space in Maravaneri, Salem—featuring studio lighting, 13 backdrops, makeup and dressing room, air conditioning, and ready-to-shoot production amenities.",
};

export default function StudioPage() {
  return (
    <div className="bg-[#1C1C1C] pt-24 text-[#F5F5F5] sm:pt-28">
      {/* Editorial Header */}
      <section className="border-b border-[#474746] pb-16 pt-8 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
                THE STUDIO // {STUDIO_INFO.locationShort}
              </p>
              <h1 className="font-editorial mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
                Built for
                <br />
                Production<span className="text-[#E10600]">.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#C0C0C0]">
                Air Studios Rental Space is a private, climate-controlled
                creative floor in Salem where photographers, models, brands,
                and filmmakers step into a pre-arranged environment without
                setup friction.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden border border-[#474746] bg-[#2A2A2A] lg:col-span-8">
              <Image
                quality={90}
                src="/images/podcast/09-tree-duo-lounge.jpg"
                alt="Air Studios main floor with tree backdrop and cane armchairs"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              <div className="relative aspect-[4/3] overflow-hidden border border-[#474746] bg-[#2A2A2A]">
                <Image
                  quality={90}
                  src="/images/props/08-chair-and-plant.jpg"
                  alt="Studio lighting and seating detail at Air Studios"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-[#474746] pt-4">
                <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
                  24/7 AVAILABILITY ADVERTISED
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C0C0C0]">
                  Confirm your preferred shoot window directly via WhatsApp or
                  phone before arriving.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Facilities Specification */}
      <section className="border-b border-[#474746] bg-[#2A2A2A] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
                SPECIFICATIONS
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-5xl">
                Facilities
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
                Designed so talent, stylists, and crew can work comfortably from
                prep to wrap.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-x-10 sm:grid-cols-2">
                {FACILITIES.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-t border-[#474746] py-5"
                  >
                    <span className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-editorial mt-1 text-xl font-semibold uppercase tracking-[-0.01em] text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C0C0C0]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Can Create */}
      <section className="bg-[#1C1C1C] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#474746] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
                PRODUCTION TYPES
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-5xl">
                What You Can Create
              </h2>
            </div>
            <Link
              href="/backdrops"
              className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#E10600]"
            >
              <span>Explore 13 Backdrops</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#474746] border-b border-[#474746]">
            {USE_CASES.map((item, idx) => (
              <div
                key={item.title}
                className="grid gap-3 py-5 sm:grid-cols-[56px_1fr_1.4fr] sm:items-baseline sm:gap-6"
              >
                <span className="font-tech text-xs text-[#E10600]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-editorial text-xl font-semibold uppercase tracking-[-0.01em] text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C0C0C0]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#474746] bg-[#2A2A2A] p-8 sm:p-10">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
                READY TO BOOK
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
                Reserve your shoot slot at Air Studios.
              </h3>
            </div>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.photoshoot)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E10600] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Book via WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
