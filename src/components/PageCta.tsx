import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/data/studioData";

export function PageCta({
  text,
  label,
  message,
}: {
  text?: string;
  label: string;
  message: string;
}) {
  return (
    <div
      className={`mt-12 flex sm:mt-16 flex-wrap items-center gap-6 border border-[#474746] bg-[#2A2A2A] p-6 sm:p-10 ${
        text ? "justify-between" : "justify-center"
      }`}
    >
      {text && (
        <p className="font-editorial max-w-2xl text-xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
          {text}
        </p>
      )}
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
