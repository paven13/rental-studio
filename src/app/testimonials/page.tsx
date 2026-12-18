import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageCta } from "@/components/PageCta";
import { YouTubeReview } from "@/components/YouTubeReview";
import {
  STUDIO_INFO,
  TESTIMONIALS,
  WHATSAPP_MESSAGES,
} from "@/data/studioData";

export const metadata: Metadata = {
  title: "Client Testimony",
  description:
    "Watch creators, models and brands share their shoot experience at Air Studios Rental Space in Salem.",
};

export default function TestimonialsPage() {
  return (
    <div className="bg-[#1C1C1C] pb-24 pt-24 text-[#F5F5F5] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-[#474746] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
              CLIENT TESTIMONY
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
              What Our Creators Say
              <span className="text-[#E10600]">.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              Creators, models and brands share their experience of shooting at
              Air Studios Rental Space, in their own words.
            </p>
            <a
              href={STUDIO_INFO.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#E10600] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500] sm:inline-flex sm:w-auto"
            >
              <span>Watch More on YouTube</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-12 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:mx-auto lg:max-w-4xl">
          {TESTIMONIALS.map((item) => (
            <YouTubeReview key={item.id} id={item.id} title={item.title} />
          ))}
        </div>

        <PageCta
          eyebrow="Ready to shoot"
          title="Got The Idea? We've Got The Space."
          label="Book Your Slot"
          message={WHATSAPP_MESSAGES.general}
        />
      </div>
    </div>
  );
}
