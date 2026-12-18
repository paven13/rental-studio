import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";

const FOOTER_ROUTES = [
  { label: "Home", href: "/" },
  { label: "The Studio", href: "/studio" },
  { label: "Backdrops", href: "/backdrops" },
  { label: "Podcast Setups", href: "/podcast" },
  { label: "Props & Furniture", href: "/props" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact & Booking", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: STUDIO_INFO.links.instagram },
  { label: "Facebook", href: STUDIO_INFO.links.facebook },
  { label: "YouTube", href: STUDIO_INFO.links.youtube },
  { label: "Google Maps", href: STUDIO_INFO.links.googleMaps },
];

const HEADING =
  "font-tech text-[15px] uppercase tracking-[0.18em] text-[#E10600]";

export function Footer() {
  return (
    <footer className="border-t border-[#474746] bg-[#1C1C1C] text-[#F5F5F5]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.6fr_1fr_1.2fr_0.8fr] lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Air Studios Rental Space"
              width={864}
              height={418}
              sizes="200px"
              quality={90}
              className="h-24 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C0C0C0]">
              {STUDIO_INFO.about}
            </p>
          </div>

          <div>
            <p className={HEADING}>Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-[#C0C0C0]">
              {FOOTER_ROUTES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-last col-span-2 lg:order-none lg:col-span-1">
            <p className={HEADING}>Visit</p>
            <address className="mt-5 text-sm not-italic leading-relaxed text-[#C0C0C0]">
              {STUDIO_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={STUDIO_INFO.phoneHref}
              className="font-tech mt-4 inline-block text-sm font-bold text-[#F5F5F5] transition-colors hover:text-[#E10600]"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>

          <div>
            <p className={HEADING}>Connect</p>
            <ul className="mt-5 space-y-3 text-sm text-[#C0C0C0]">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F5F5]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="font-tech mt-12 border-t border-[#474746] pt-6 text-center text-[11px] uppercase tracking-[0.14em] text-[#C0C0C0]/70">
          &copy; 2026 {STUDIO_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
