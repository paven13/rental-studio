import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/data/studioData";
import { PodcastPortfolioClient } from "@/components/PodcastPortfolioClient";

export const metadata: Metadata = {
  title: "Podcast & Content Setups",
  description:
    "Explore solo and two-person podcast, interview, and video content setups at Air Studios Rental Space in Salem.",
};

export default function PodcastPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-[#474746] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#E10600]">
              PODCAST &amp; RECORDING // 13 CONFIGURATIONS
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
              Your Voice.
              <br />
              Your Setting<span className="text-[#E10600]">.</span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              Thirteen visual configurations for podcasts, interviews, and
              talking-head productions—featuring varied seating, colourful
              backdrops, gobo shadow lighting, and boom-arm setups.
            </p>
            <p className="font-tech mt-3 text-[11px] uppercase tracking-[0.12em] text-[#C0C0C0]/75">
              Confirm specific microphone &amp; recording requirements when
              booking.
            </p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.podcast)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#E10600] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Enquire About Podcast Setups</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <PodcastPortfolioClient />
      </div>
    </div>
  );
}
