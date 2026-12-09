import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import {
  STUDIO_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/data/studioData";

const FEATURED_BACKDROPS = [
  {
    code: "04 / DRAPES",
    title: "Royal Grandeur",
    src: "/images/backdrops/04-royal-grandeur.jpg",
    alt: "Royal Grandeur velvet drape backdrop at Air Studios",
  },
  {
    code: "02 / TEXTURED",
    title: "Crimson Mood",
    src: "/images/backdrops/02-crimson-mood.jpg",
    alt: "Crimson Mood textured backdrop at Air Studios",
  },
  {
    code: "05 / HERITAGE",
    title: "Traditional Elegance",
    src: "/images/backdrops/05-traditional-elegance.jpg",
    alt: "Traditional Elegance golden jaali backdrop at Air Studios",
  },
] as const;

const STUDIO_FEATURES = [
  "Professional Studio Setup",
  "Creative Backdrops",
  "Curated Props",
  "Premium Lighting",
  "Makeup & Dressing Room",
  "24/7 Available",
] as const;

const STUDIO_ROUTES = [
  {
    code: "01",
    label: "Studio & Facilities",
    meta: "Lighting · Dressing Room · A/C",
    href: "/studio",
  },
  {
    code: "02",
    label: "Podcast & Recording",
    meta: "13 Duo & Solo Setups",
    href: "/podcast",
  },
  {
    code: "03",
    label: "Props & Furniture",
    meta: "Seating · Plants · Shelves",
    href: "/props",
  },
  {
    code: "04",
    label: "Studio Gallery",
    meta: "Full-Frame Visual Archive",
    href: "/gallery",
  },
] as const;

export default function HomePage() {
  return (
    <div>
      {/* 1. Full-Bleed Dark Production Hero */}
      <section className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden bg-[#1C1C1C] pt-24 text-[#F5F5F5]">
        <div className="absolute inset-0">
          <Image
            quality={90}
            src="/images/backdrops/04-royal-grandeur.jpg"
            alt="Air Studios Rental Space main shooting bay in Salem"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/65 to-[#1C1C1C]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/95 via-[#1C1C1C]/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#C0C0C0]">
            {STUDIO_INFO.locationShort} &nbsp;//&nbsp; NO 46/B MARAVANERI MAIN RD
          </p>

          <h1 className="font-editorial mt-5 max-w-4xl text-[2.5rem] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl lg:text-[4.5rem]">
            Your Story.
            <br />
            Our Space.
            <br />
            Endless Possibilities<span className="text-[#E10600]">.</span>
          </h1>

          <p className="font-tech mt-6 text-xs uppercase tracking-[0.18em] text-[#F5F5F5] sm:text-sm">
            Creative Studio Rental Space for Every Kind of Shoot
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C0C0C0] sm:text-lg">
            Your ideas deserve more than just a space, they deserve the
            perfect setting.{" "}
            <strong className="font-semibold text-[#F5F5F5]">
              Air Studios Rental Space
            </strong>{" "}
            brings together stunning backdrops, thoughtfully curated props, and
            versatile podcast setups for photoshoots, engaging content, and
            professional productions. Every detail is designed to inspire
            creativity and bring your vision to life.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E10600] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-150 hover:bg-[#B80500]"
            >
              <span>Book Your Slot</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <Link
              href="/studio"
              className="inline-flex items-center gap-2 border border-[#474746] bg-[#1C1C1C]/75 px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F5F5] transition-colors duration-150 hover:border-[#C0C0C0]"
            >
              <span>Explore the Studio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="relative z-10 border-t border-[#474746]/80 bg-[#1C1C1C]/80">
          <div className="font-tech mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0] sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <span className="font-semibold text-[#F5F5F5]">
              Come In. Create Something<span className="text-[#E10600]">.</span>
            </span>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {STUDIO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-[#E10600]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Featured Backdrops — Asymmetric 1-Large + 2-Stacked Showcase */}
      <section className="border-t border-[#474746] bg-[#2A2A2A] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[#474746] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
                Premium Studio Backdrops
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-4xl">
                Pick Your Perfect Setting
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
                Explore a variety of beautifully designed backdrops and
                creative studio setups, perfect for photoshoots, reels, product
                shoots, podcasts, brand campaigns and content creation. Find
                the perfect setting for every creative idea.
              </p>
            </div>
            <Link
              href="/backdrops"
              className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:text-[#E10600]"
            >
              <span>View All 13 Backdrops</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Large Primary Frame */}
            <Link
              href="/backdrops"
              className="group block lg:col-span-7"
            >
              <div className="relative aspect-[4/4.2] overflow-hidden border border-[#474746] bg-[#1C1C1C]">
                <Image
                  quality={90}
                  src={FEATURED_BACKDROPS[0].src}
                  alt={FEATURED_BACKDROPS[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between border-b border-[#474746]/70 pb-3">
                <span className="font-editorial text-xl font-semibold uppercase tracking-[-0.01em] text-[#F5F5F5] group-hover:text-[#E10600]">
                  {FEATURED_BACKDROPS[0].title}
                </span>
                <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]">
                  {FEATURED_BACKDROPS[0].code}
                </span>
              </div>
            </Link>

            {/* Two Stacked Secondary Frames */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              {FEATURED_BACKDROPS.slice(1).map((item) => (
                <Link
                  key={item.code}
                  href="/backdrops"
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border border-[#474746] bg-[#1C1C1C]">
                    <Image
                      quality={90}
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between border-b border-[#474746]/70 pb-2.5">
                    <span className="font-editorial text-lg font-semibold uppercase tracking-[-0.01em] text-[#F5F5F5] group-hover:text-[#E10600]">
                      {item.title}
                    </span>
                    <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]">
                      {item.code}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Production Space & Route Directory */}
      <section className="border-t border-[#474746] bg-[#1C1C1C] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
                The Podcast Experience
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-[#F5F5F5] sm:text-5xl">
                Where Every Conversation
                <br />
                Finds Its Voice<span className="text-[#E10600]">.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
                A thoughtfully designed podcast space with professional
                lighting, comfortable seating, quality acoustics and dedicated
                recording arrangements. Everything you need to turn meaningful
                conversations into compelling content.
              </p>

              <div className="mt-8 border-t border-[#474746]">
                {STUDIO_ROUTES.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="group flex items-center justify-between border-b border-[#474746] py-4 transition-colors hover:bg-[#2A2A2A] sm:px-3"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-tech text-xs text-[#E10600]">
                        {route.code}
                      </span>
                      <div>
                        <p className="font-editorial text-xl font-semibold text-[#F5F5F5] group-hover:text-[#E10600]">
                          {route.label}
                        </p>
                        <p className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#C0C0C0]/80">
                          {route.meta}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#C0C0C0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E10600]" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Asymmetric Studio & Podcast Preview */}
            <div className="grid gap-5 sm:grid-cols-12 lg:col-span-6">
              <Link
                href="/podcast"
                className="group block sm:col-span-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden border border-[#474746] bg-[#2A2A2A]">
                  <Image
                    quality={90}
                    src="/images/podcast/09-tree-duo-lounge.jpg"
                    alt="Air Studios podcast and interview lounge setup"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <Link href="/props" className="group block sm:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden border border-[#474746] bg-[#2A2A2A]">
                  <Image
                    quality={90}
                    src="/images/props/08-chair-and-plant.jpg"
                    alt="Studio chair and brass planter under window light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="flex flex-col justify-between border border-[#474746] bg-[#2A2A2A] p-5 sm:col-span-5">
                <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#E10600]">
                  Salem Studio
                </p>
                <div>
                  <p className="text-xs leading-relaxed text-[#C0C0C0]">
                    No 46/B, Maravaneri Main Rd, Maravaneri, Salem - 636007
                  </p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-tech mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#F5F5F5] hover:text-[#E10600]"
                  >
                    <Phone className="h-3 w-3 text-[#E10600]" />
                    <span>{STUDIO_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Closing Booking Strip */}
      <section className="border-t border-[#474746] bg-[#2A2A2A] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#E10600]">
              Ready to Shoot
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F5] sm:text-4xl">
              Got The Idea? We&apos;ve Got The Space.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
              Your next creative session deserves the right setting. Choose
              your date, secure your slot and bring your vision to life.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E10600] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
            >
              <span>Reserve Your Studio Slot</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[#474746] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F5F5] transition-colors hover:border-[#C0C0C0]"
            >
              <span>Contact &amp; Location</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
