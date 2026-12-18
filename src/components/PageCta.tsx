import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/data/studioData";

export function PageCta({
  eyebrow,
  title,
  label,
  message,
}: {
  eyebrow?: string;
  title: string;
  label: string;
  message: string;
}) {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#474746] bg-[#2A2A2A] p-6 sm:mt-16 sm:p-10">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-tech text-[15px] uppercase tracking-[0.2em] text-[#E10600]">
            {eyebrow}
          </p>
        )}
        <p className="font-editorial mt-2 text-xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
          {title}
        </p>
      </div>
      <a
        href={getWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 bg-[#E10600] px-5 text-center sm:w-auto sm:px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}
