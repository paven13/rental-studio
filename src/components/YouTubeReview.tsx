"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";

/** Click-to-play YouTube Short: loads the player only when asked. */
export function YouTubeReview({
  id,
  title,
  className = "",
}: {
  id: string;
  title: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={className}>
      <div className="relative aspect-[9/16] overflow-hidden border border-[#474746] bg-[#2A2A2A]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 block h-full w-full"
          >
            <Image
              quality={90}
              src={`/images/testimonials/${id}.jpg`}
              alt=""
              fill
              sizes="(max-width: 640px) 62vw, (max-width: 1024px) 30vw, 340px"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/60 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#E10600] text-white transition-colors group-hover:bg-[#B80500]">
              <Play className="h-5 w-5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-3">
        <span className="font-editorial text-sm font-semibold leading-snug text-[#F5F5F5] sm:text-base">
          {title}
        </span>
        <a
          href={`https://www.youtube.com/shorts/${id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch "${title}" on YouTube`}
          className="mt-0.5 shrink-0 text-[#C0C0C0] transition-colors hover:text-[#E10600]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </figcaption>
    </figure>
  );
}
