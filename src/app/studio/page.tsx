import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import {
  FACILITIES,
  TESTIMONIALS,
  USE_CASES,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/data/studioData";

export const metadata: Metadata = {
  title: "The Studio & Facilities",
  description:
    "Explore Air Studios Rental Space in Maravaneri, Salem—featuring studio lighting, creative backdrops, makeup and dressing room, air conditioning, and ready-to-shoot production amenities.",
};

export default function StudioPage() {
  return (
    <div className="bg-[#1C1C1C] pt-24 text-[#F5F5F5] sm:pt-28">
      {/* Editorial Header */}
      <section className="border-b border-[#474746] pb-16 pt-8 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
                THE STUDIO
              </p>
              <h1 className="font-editorial mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl">
                Your Vision.
                <br />
                Our Creative Space<span className="text-[#E10600]">.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#C0C0C0]">
                A professionally equipped creative space designed to bring ideas
                to life. From photography and videography to podcasts, brand
                shoots and content production, AIR Studios offers versatile
                setups, curated backdrops, essential props and professional
                lighting to make every creative session effortless.
              </p>
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.photoshoot)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#E10600] px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500] sm:inline-flex sm:w-auto"
              >
                <span>Made for Creators. Built for Creativity.</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden border border-[#474746] bg-[#2A2A2A] lg:col-span-8">
              <Image
                quality={90}
                src="/images/gallery/studio-floor-wide.jpg"
                alt="Air Studios main floor with backdrops rigged side by side"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-span-4 lg:flex lg:flex-col">
              <div className="relative aspect-square overflow-hidden sm:aspect-[4/3] border border-[#474746] bg-[#2A2A2A] lg:aspect-auto lg:flex-1">
                <Image
                  quality={90}
                  src="/images/gallery/lighting-setup.jpg"
                  alt="Softboxes and lighting rig on the Air Studios floor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden sm:aspect-[4/3] border border-[#474746] bg-[#2A2A2A] lg:aspect-auto lg:flex-1">
                <Image
                  quality={90}
                  src="/images/podcast/12-midnight-roundtable.jpg"
                  alt="Midnight roundtable podcast setup at Air Studios"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Facilities Specification */}
      <section className="border-b border-[#474746] bg-[#2A2A2A] py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
                STUDIO AMENITIES
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-5xl">
                Everything in Place.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
                Thoughtfully equipped facilities designed to keep every shoot
                comfortable, convenient and seamless from setup to final take.
              </p>
              <Link
                href="/gallery"
                className="font-tech mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#E10600]"
              >
                <span>See What&apos;s Inside Our Studio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-x-4 sm:gap-x-10">
                {FACILITIES.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-[#474746] py-4 sm:py-5"
                  >
                    <h3 className="font-editorial text-base font-semibold uppercase leading-tight sm:text-xl tracking-[-0.01em] text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed sm:text-sm text-[#C0C0C0]">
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
      <section className="bg-[#1C1C1C] py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#474746] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
                PRODUCTION POSSIBILITIES
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-5xl">
                Made for Every Kind of Shoot
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C0C0C0]">
                From creative portraits to brand campaigns, explore what you can
                create at AIR Studios.
              </p>
            </div>
            <Link
              href="/backdrops"
              className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#E10600]"
            >
              <span>Explore Backdrops</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 border-b border-[#474746] sm:block sm:divide-y sm:divide-[#474746]">
            {USE_CASES.map((item) => (
              <div
                key={item.title}
                className="grid content-start gap-2 border-t border-[#474746] py-4 sm:gap-6 sm:border-t-0 sm:py-5 sm:grid-cols-[1fr_1.4fr] sm:items-baseline sm:gap-6"
              >
                <h3 className="font-editorial text-base font-semibold uppercase leading-tight sm:text-xl tracking-[-0.01em] text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#C0C0C0] sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#474746] bg-[#2A2A2A] p-6 sm:p-10">
            <div>
              <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
                THE SPACE IS YOURS.
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
                Bring your ideas. We&apos;ve got everything ready.
              </h3>
            </div>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.photoshoot)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#E10600] px-7 text-center sm:w-auto py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Book The Space. Own The Frame.</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <TestimonialsSection items={TESTIMONIALS.slice(3, 6)} bg="bg-[#2A2A2A]" />
    </div>
  );
}
