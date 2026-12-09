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
  { label: "Contact & Booking", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: STUDIO_INFO.links.instagram },
  { label: "Facebook", href: STUDIO_INFO.links.facebook },
  { label: "YouTube", href: STUDIO_INFO.links.youtube },
];

export function Footer() {
  return (
    <footer className="border-t border-[#474746] bg-[#1C1C1C] text-[#F5F5F5]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#474746] pb-12 md:grid-cols-12">
          {/* Brand & Address */}
          <div className="md:col-span-5">
            <p className="font-editorial text-xl font-bold tracking-[-0.02em]">
              AIR STUDIOS RENTAL SPACE
            </p>
            <p className="font-tech mt-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
              {STUDIO_INFO.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C0C0C0]">
              {STUDIO_INFO.about}
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#C0C0C0]">
              {STUDIO_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={STUDIO_INFO.phoneHref}
              className="font-tech mt-3 inline-block text-sm font-bold text-[#F5F5F5] transition-colors hover:text-[#E10600]"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>

          {/* Client-Side Routes */}
          <div className="md:col-span-4">
            <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#C0C0C0]">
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

          {/* Socials & Maps */}
          <div className="md:col-span-3">
            <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C0C0C0]">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F5F5]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E10600]" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={STUDIO_INFO.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F5F5]"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E10600]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="font-tech mt-8 flex flex-col items-start justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-[#C0C0C0]/70 sm:flex-row sm:items-center">
          <p>&copy; 2026 {STUDIO_INFO.name}. All rights reserved.</p>
          <p>Maravaneri, Salem, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
