"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/data/studioData";

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  src: string;
  width: number;
  height: number;
  eyebrow?: string;
  whatsappMessage: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  const handlePrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onSelectIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#474746] bg-[#1C1C1C] text-[#F5F5F5] lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center border border-[#474746] bg-[#1C1C1C] text-[#F5F5F5] transition-colors hover:border-[#E10600] hover:text-[#E10600]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Stage */}
        <div className="relative flex min-h-[44vh] flex-1 items-center justify-center bg-[#141414] p-4 sm:min-h-[58vh] sm:p-8">
          <div className="relative flex max-h-[68vh] w-full items-center justify-center">
            <Image
              quality={90}
              src={current.src}
              alt={current.title}
              width={current.width}
              height={current.height}
              className="max-h-[68vh] w-auto object-contain"
              priority
            />
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#474746] bg-[#1C1C1C]/90 text-[#F5F5F5] transition-colors hover:border-[#E10600] hover:text-[#E10600]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#474746] bg-[#1C1C1C]/90 text-[#F5F5F5] transition-colors hover:border-[#E10600] hover:text-[#E10600]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Details Panel */}
        <div className="flex w-full flex-col justify-between border-t border-[#474746] p-6 sm:p-8 lg:w-80 lg:border-l lg:border-t-0">
          <div>
            <div className="font-tech flex items-center justify-between pr-12 text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]">
              <span>{current.eyebrow ?? "Studio Frame"}</span>
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-editorial mt-4 text-3xl font-bold leading-tight text-[#F5F5F5]">
              {current.title}
            </h3>
            {current.subtitle && (
              <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
                {current.subtitle}
              </p>
            )}
          </div>

          <div className="mt-8 border-t border-[#474746] pt-6">
            <a
              href={getWhatsAppUrl(current.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#E10600] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
