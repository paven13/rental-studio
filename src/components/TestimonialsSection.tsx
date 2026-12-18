import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Testimonial } from "@/data/studioData";
import { YouTubeReview } from "@/components/YouTubeReview";

export function TestimonialsSection({
  items,
  bg,
}: {
  items: Testimonial[];
  bg: string;
}) {
  return (
    <section className={`border-t border-[#474746] ${bg} py-14 sm:py-24`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#474746] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-tech text-[13px] uppercase tracking-[0.18em] text-[#E10600]">
              Client Testimony
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-4xl">
              What Our Creators Say
            </h2>
          </div>
          <Link
            href="/testimonials"
            className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:text-[#E10600]"
          >
            <span>View All Testimonials</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Phones: swipe sideways. Larger screens: a row. */}
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-auto sm:mt-10 sm:grid sm:max-w-4xl sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <YouTubeReview
              key={item.id}
              id={item.id}
              title={item.title}
              className="w-[62%] shrink-0 snap-start sm:w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
