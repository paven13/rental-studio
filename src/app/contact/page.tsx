import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  STUDIO_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/data/studioData";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Book your shoot slot at Air Studios Rental Space, No 46/B, Maravaneri Main Rd, Salem - 636007. Enquire on WhatsApp or call +91 93634 37147.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="border-b border-[#474746] pb-10">
          <h1 className="font-editorial text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
            Visit &amp; Book Your Slot<span className="text-[#E10600]">.</span>
          </h1>
          <p className="font-tech mt-6 text-xs uppercase tracking-[0.18em] text-[#F5F5F5] sm:text-sm">
            Let&apos;s Create Something Amazing
          </p>
          <p className="font-editorial mt-3 text-xl font-semibold uppercase tracking-[-0.01em] text-[#C0C0C0] sm:text-2xl">
            The Stage Is Set. Are You?
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Left: Address & Direct Channels */}
          <div className="space-y-10 lg:col-span-6">
            <div className="border-l-2 border-[#E10600] pl-6">
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
                Studio Address
              </p>
              <p className="font-editorial mt-2 text-2xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
                {STUDIO_INFO.name}
              </p>
              <address className="mt-2 not-italic text-base leading-relaxed text-[#C0C0C0]">
                {STUDIO_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="grid gap-6 border-y border-[#474746] py-8 sm:grid-cols-2">
              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]/75">
                  Phone &amp; WhatsApp
                </p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="font-tech mt-2 inline-flex items-center gap-2 text-lg font-bold text-[#F5F5F5] transition-colors hover:text-[#E10600]"
                >
                  <Phone className="h-4 w-4 text-[#E10600]" />
                  <span>{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]/75">
                  Directions
                </p>
                <a
                  href={STUDIO_INFO.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#E10600] transition-colors hover:text-[#F5F5F5]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]/75">
                Official Profiles
              </p>
              <div className="font-tech mt-4 flex flex-wrap gap-6 text-xs uppercase tracking-[0.16em]">
                <a
                  href={STUDIO_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-[#E10600]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E10600]" />
                </a>
                <a
                  href={STUDIO_INFO.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-[#E10600]"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E10600]" />
                </a>
                <a
                  href={STUDIO_INFO.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-[#E10600]"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E10600]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Direct WhatsApp Booking Panel (first on phones) */}
          <div className="order-first lg:order-none lg:col-span-6">
            <div className="border border-[#474746] bg-[#2A2A2A] p-6 text-[#F5F5F5] sm:p-10">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
                DIRECT BOOKING ENQUIRY
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-bold uppercase leading-tight text-[#F5F5F5] sm:text-4xl">
                Pick Your Date. We&apos;ll Set The Scene
                <span className="text-[#E10600]">.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
                Got a date in mind? Let&apos;s make it a shoot day. Reach out on
                WhatsApp, check available slots and get your favourite setup
                reserved.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between bg-[#E10600] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B80500]"
                >
                  <span>Book Your Slot on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.podcast)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between border border-[#474746] bg-[#1C1C1C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#C0C0C0]"
                >
                  <span>Enquire About Podcast Setups</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E10600]" />
                </a>

                <a
                  href={STUDIO_INFO.phoneHref}
                  className="flex w-full items-center justify-between border border-[#474746] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#C0C0C0] transition-colors hover:border-[#C0C0C0] hover:text-[#F5F5F5]"
                >
                  <span>Call {STUDIO_INFO.phoneDisplay}</span>
                  <Phone className="h-4 w-4 text-[#E10600]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
