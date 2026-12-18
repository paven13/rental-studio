export const STUDIO_INFO = {
  name: "Air Studios Rental Space",
  shortName: "AIR STUDIOS",
  tagline: "Your Vision. Our Space.",
  phoneDisplay: "+91 93634 37147",
  phoneHref: "tel:+919363437147",
  whatsappNumber: "919363437147",
  addressLines: [
    "No 46/B, Maravaneri Main Rd,",
    "Maravaneri, Salem - 636007,",
    "Tamil Nadu, India.",
  ],
  about:
    "Your next creative idea deserves the perfect setting. Step into a premium studio space rental in Salem, designed for photoshoots, podcasts, brand campaigns and content creation. Your vision, our space, endless possibilities.",
  locationShort: "MARAVANERI, SALEM",
  links: {
    googleMaps:
      "https://www.google.com/maps/place/Air+Studios+Rental+Space/@11.6615165,78.1615311,17z/data=!3m1!4b1!4m6!3m5!1s0x3babf1d349ac7da7:0xd65613c312d1f32e!8m2!3d11.6615165!4d78.1615311!16s%2Fg%2F11zz7rhdyd",
    instagram: "https://www.instagram.com/airstudiosrentalspace/",
    facebook: "https://www.facebook.com/people/Air-Studios-Rental-Space/61593399814165",
    youtube: "https://www.youtube.com/@AirStudiosRentalSpace/",
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Hi Air Studios! I'm interested in booking your rental space. Could you please share the available slots and rental details?",
  podcast:
    "Hi Air Studios! I'd like to enquire about your podcast and content creation setups. Could you share available slots and setup details?",
  photoshoot:
    "Hi Air Studios! I'm planning a photoshoot and would love to know your available slots and studio details.",
  props:
    "Hi Air Studios! I'd like to enquire about your props and furniture. Could you share what's available and the rental details?",
  backdrops:
    "Hi Air Studios! I'd like to enquire about your backdrops. Could you share what's available and the rental details?",
  backdrop: (label: string) =>
    `Hi Air Studios! I'm interested in booking a shoot with the "${label}" backdrop. Could you share available slots and details?`,
} as const;

export type BackdropCategory =
  | "All"
  | "Floral & Botanical"
  | "Textured & Minimal"
  | "Drapes & Architectural";

export interface BackdropItem {
  id: string;
  label: string;
  category: Exclude<BackdropCategory, "All">;
  description: string;
  src: string;
  width: number;
  height: number;
  featured?: "tall" | "wide" | "standard";
}

export const BACKDROPS: BackdropItem[] = [
  {
    id: "floral-stories",
    label: "Floral Stories",
    category: "Floral & Botanical",
    description:
      "Lush coral-red peonies and lotus blooms for editorial portraits and beauty campaigns.",
    src: "/images/backdrops/01-floral-stories.jpg",
    width: 1707,
    height: 2560,
    featured: "tall",
  },
  {
    id: "crimson-mood",
    label: "Crimson Mood",
    category: "Textured & Minimal",
    description:
      "Deep mottled crimson canvas with dramatic shadow depth for fashion and moody portraits.",
    src: "/images/backdrops/02-crimson-mood.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "nature-within",
    label: "Nature Within",
    category: "Floral & Botanical",
    description:
      "Warm sunlit tree-of-life backdrop framed by twin window panels and indoor greenery.",
    src: "/images/backdrops/03-nature-within.jpg",
    width: 2560,
    height: 1707,
    featured: "wide",
  },
  {
    id: "royal-grandeur",
    label: "Royal Grandeur",
    category: "Drapes & Architectural",
    description:
      "Palatial crimson velvet drapes, classical columns, chandelier light, and ornate floor rug.",
    src: "/images/backdrops/04-royal-grandeur.jpg",
    width: 1707,
    height: 2560,
    featured: "tall",
  },
  {
    id: "traditional-elegance",
    label: "Traditional Elegance",
    category: "Floral & Botanical",
    description:
      "Golden jaali screens, marigold garlands, and festive florals tailored for cultural shoots.",
    src: "/images/backdrops/05-traditional-elegance.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "floral-romance",
    label: "Floral Romance",
    category: "Floral & Botanical",
    description:
      "Soft ivory arch adorned with white roses, pampas plumes, and peacock feather accents.",
    src: "/images/backdrops/06-floral-romance.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "monochrome-texture",
    label: "Monochrome Texture",
    category: "Textured & Minimal",
    description:
      "Charcoal-to-silver hand-brushed vignette for timeless headshots and crisp product framing.",
    src: "/images/backdrops/07-monochrome-texture.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "warm-minimalism",
    label: "Warm Minimalism",
    category: "Textured & Minimal",
    description:
      "Sun-baked terracotta and sand plaster texture for clean lookbooks and personal branding.",
    src: "/images/backdrops/08-warm-minimalism.jpg",
    width: 1707,
    height: 2560,
    featured: "wide",
  },
  {
    id: "midnight-blue",
    label: "Midnight Blue",
    category: "Textured & Minimal",
    description:
      "Deep indigo-slate textured canvas built for dramatic rim lighting and editorial contrast.",
    src: "/images/backdrops/09-midnight-blue.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "teal-expressions",
    label: "Teal Expressions",
    category: "Textured & Minimal",
    description:
      "Rich painterly teal sweep offering vibrant colour separation for creators and reels.",
    src: "/images/backdrops/10-teal-expressions.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "earth-tones",
    label: "Earth Tones",
    category: "Textured & Minimal",
    description:
      "Raw umber and weathered parchment patina for grounded, organic storytelling.",
    src: "/images/backdrops/11-earth-tones.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
  {
    id: "golden-drapes",
    label: "Golden Drapes",
    category: "Drapes & Architectural",
    description:
      "Luminous amber and bronze pleated curtains with a warm central glow.",
    src: "/images/backdrops/12-golden-drapes.jpg",
    width: 1707,
    height: 2560,
    featured: "tall",
  },
  {
    id: "abstract-stories",
    label: "Abstract Stories",
    category: "Drapes & Architectural",
    description:
      "Sculptural stone-and-crimson heart forms with sheer flowing fabric on warm ochre.",
    src: "/images/backdrops/13-abstract-stories.jpg",
    width: 1707,
    height: 2560,
    featured: "standard",
  },
];

export interface StudioPhoto {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  width: number;
  height: number;
  category: "Podcast" | "Props";
}

export const PODCAST_SETUPS: StudioPhoto[] = [
  {
    id: "podcast-09",
    title: "Dual Cane Lounge — Tree Backdrop",
    subtitle:
      "Two-person interview configuration with cane-back armchairs, macramé pouf, and warm floor lamp.",
    src: "/images/podcast/09-tree-duo-lounge.jpg",
    width: 2560,
    height: 1707,
    category: "Podcast",
  },
  {
    id: "podcast-06",
    title: "Crimson Interview Pairing",
    subtitle:
      "Twin cane-back wooden armchairs set against a deep crimson backdrop for intimate conversations.",
    src: "/images/podcast/06-crimson-duo-cane.jpg",
    width: 2560,
    height: 1707,
    category: "Podcast",
  },
  {
    id: "podcast-05",
    title: "Warm Minimal Duo",
    subtitle:
      "Elevated bar stools with botanical accents against a neutral textured backdrop.",
    src: "/images/podcast/05-warm-duo-stools.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-08",
    title: "Crimson Interview Desk",
    subtitle:
      "Two-seat wooden desk on crimson canvas with a floral gobo projection and tabletop styling.",
    src: "/images/podcast/08-crimson-desk-duo.jpg",
    width: 2560,
    height: 1707,
    category: "Podcast",
  },
  {
    id: "podcast-12",
    title: "Midnight Roundtable",
    subtitle:
      "Dark draped backdrop with a dotted light pattern, shared desk, bar stools, and mic stand.",
    src: "/images/podcast/12-midnight-roundtable.jpg",
    width: 2560,
    height: 1707,
    category: "Podcast",
  },
  {
    id: "podcast-07",
    title: "Teal Window-Light Solo",
    subtitle:
      "Window-grid light projection on teal canvas with cane seating and sunflower accents.",
    src: "/images/podcast/07-teal-window-solo.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-02",
    title: "Midnight Blue Creator Corner",
    subtitle:
      "Deep blue textured backdrop with radial light pattern, bar stool, and tripod floor lamp.",
    src: "/images/podcast/02-midnight-radial.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-10",
    title: "Dark Studio Radial Lounge",
    subtitle:
      "Low-key dark backdrop with soft radial light, cane armchair, and woven pouf.",
    src: "/images/podcast/10-dark-radial-lounge.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-11",
    title: "Sunlit Blinds Minimalist",
    subtitle:
      "Diagonal blind-shadow lighting across warm plaster texture with tropical foliage.",
    src: "/images/podcast/11-warm-blinds-solo.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-13",
    title: "Editorial Shelf Corner",
    subtitle:
      "Warm window-grid shadow with diamond wall shelf and cane-back seating.",
    src: "/images/podcast/13-warm-grid-shelf.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-01",
    title: "Crimson Geometric Light",
    subtitle:
      "Warm red backdrop accented with sharp triangular light projection and bar stool.",
    src: "/images/podcast/01-crimson-triangle.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-03",
    title: "Monochrome Gobo Studio",
    subtitle:
      "Grey textured canvas with patterned light projection, stool, and floor lamp.",
    src: "/images/podcast/03-monochrome-gobo.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
  {
    id: "podcast-04",
    title: "Executive Monochrome Setup",
    subtitle:
      "Three-tier wooden display shelf paired with a dark mesh studio chair.",
    src: "/images/podcast/04-monochrome-desk.jpg",
    width: 1707,
    height: 2560,
    category: "Podcast",
  },
];

export const PROPS_COLLECTION: StudioPhoto[] = [
  {
    id: "prop-07",
    title: "Tufted Leather Sofa",
    subtitle:
      "Deep espresso sofa with patterned cushions, styled under window-shadow lighting.",
    src: "/images/props/07-leather-sofa.jpg",
    width: 2560,
    height: 1707,
    category: "Props",
  },
  {
    id: "prop-08",
    title: "Brass Planter & Accent Chair",
    subtitle:
      "Tropical foliage on a slender gold stand paired with a warm wood-and-steel chair.",
    src: "/images/props/08-chair-and-plant.jpg",
    width: 2560,
    height: 1707,
    category: "Props",
  },
  {
    id: "prop-12",
    title: "Vintage Gas Lantern",
    subtitle: "Rustic red pressure lantern with a mesh hood, an easy period-style accent.",
    src: "/images/props/12-gas-lantern.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-01",
    title: "Tripod Shelf Floor Lamp",
    subtitle:
      "Matte black tripod lamp with patterned warm shade and integrated display tiers.",
    src: "/images/props/01-floor-lamp.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-10",
    title: "Diamond Wooden Wall Shelf",
    subtitle: "Geometric timber shelf styled with editorial books and magazines.",
    src: "/images/props/10-diamond-shelf.jpg",
    width: 2560,
    height: 1707,
    category: "Props",
  },
  {
    id: "prop-04",
    title: "Macramé Woven Pouf",
    subtitle: "Hand-knotted cotton pouf stool on turned wooden legs.",
    src: "/images/props/04-macrame-pouf.jpg",
    width: 2560,
    height: 1707,
    category: "Props",
  },
  {
    id: "prop-09",
    title: "Vintage Yellow Payphone",
    subtitle: "Retro public telephone prop for editorial, music, and storytelling sets.",
    src: "/images/props/09-vintage-payphone.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-13",
    title: "Ornate Persian-Style Rug",
    subtitle:
      "Blue and ivory medallion carpet for floor seating and traditional compositions.",
    src: "/images/props/13-persian-rug.jpg",
    width: 2560,
    height: 1707,
    category: "Props",
  },
  {
    id: "prop-11",
    title: "Three-Tier Display Shelf",
    subtitle:
      "Asymmetric wooden shelving unit with greenery and warm Edison bulb accent.",
    src: "/images/props/11-tier-shelf.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-02",
    title: "Botanical Brass Stand",
    subtitle: "Broad-leaf indoor plant elevated in a brushed gold planter.",
    src: "/images/props/02-gold-stand-plant.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-03",
    title: "Sunflower Arrangement",
    subtitle: "Tall sculptural sunflower stems in a textured dark vase.",
    src: "/images/props/03-sunflower-vase.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-06",
    title: "Timber & Steel Bar Stool",
    subtitle: "High-profile creator stool with walnut-tone seat and backrest.",
    src: "/images/props/06-bar-stool.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
  {
    id: "prop-05",
    title: "Marigold Painted Planter",
    subtitle:
      "Vibrant cobalt sculptural accent dressed with fresh-look marigold garlands.",
    src: "/images/props/05-floral-tire-planter.jpg",
    width: 1707,
    height: 2560,
    category: "Props",
  },
];

export interface Testimonial {
  /** YouTube Shorts id on the studio's channel. */
  id: string;
  title: string;
}

// Client review videos from youtube.com/@AirStudiosRentalSpace. Thumbnails live in
// /public/images/testimonials/<id>.jpg.
export const TESTIMONIALS: Testimonial[] = [
  { id: "JHzKonbu3EI", title: "A Creator's Experience at Air Studios" },
  { id: "jdHrbYV3_qk", title: "Another Happy Creator, Another Wonderful Experience" },
  { id: "fakMV5FXfX0", title: "One Happy Review, Endless Creative Possibilities" },
  { id: "pqR7tnIZEJY", title: "From Namakkal to Salem, All for a Great Shoot" },
  { id: "WKO7nQ5ERGw", title: "A Great Studio Experience Makes Every Shoot Memorable" },
  { id: "ksCbULyTowc", title: "Dhanu's Creative Shoot at Air Studios" },
];

export const USE_CASES = [
  {
    title: "Photoshoots",
    description:
      "Creative backdrops and professional lighting for portraits, couples, and lifestyle photography.",
  },
  {
    title: "Podcast Shoots",
    description:
      "Comfortable seating and dedicated setups for podcasts and interviews.",
  },
  {
    title: "Reels Shoots",
    description:
      "Creative backgrounds and lighting for engaging social media videos.",
  },
  {
    title: "Brand Shoots",
    description:
      "Versatile studio setups for brand promotions, launches, and campaigns.",
  },
  {
    title: "Product Shoots",
    description:
      "Curated props, backdrops, and lighting for attractive product photography.",
  },
  {
    title: "Makeup Shoots",
    description:
      "Well-lit setups for makeup artists, beauty portfolios, and tutorials.",
  },
  {
    title: "Advertising Shoots",
    description:
      "Flexible studio spaces for commercial advertisements and promotional content.",
  },
  {
    title: "Portfolio Shoots",
    description:
      "Professional setups for building impressive photography and creative portfolios.",
  },
  {
    title: "Model Shoots",
    description:
      "Multiple backdrops and lighting styles for model portfolios and fashion shoots.",
  },
  {
    title: "YouTube Video Shoots",
    description:
      "Ready-to-shoot spaces for YouTube videos, tutorials, and creator content.",
  },
  {
    title: "Short Film Shoots",
    description:
      "Indoor creative spaces for short films and storytelling productions.",
  },
  {
    title: "Personal Branding",
    description:
      "Professional settings for founders, creators, educators, and entrepreneurs.",
  },
] as const;

export const FACILITIES = [
  {
    title: "Professional Studio Setup",
    detail:
      "Fully equipped creative space for photography, videography, and content production.",
  },
  {
    title: "Creative Backdrops",
    detail:
      "Floral, textured, draped, minimal backdrops, and green mat setup.",
  },
  {
    title: "Curated Props & Furniture",
    detail:
      "Versatile props, furniture, and decorative elements for creative setups.",
  },
  {
    title: "Premium Lighting",
    detail:
      "Professional lighting and gobo projections for mood and depth.",
  },
  {
    title: "Makeup & Dressing Room",
    detail:
      "Private space for wardrobe changes, hairstyling, and makeup touch-ups.",
  },
  {
    title: "Ready-to-Shoot Space",
    detail:
      "Pre-arranged creative floor designed for hassle-free production.",
  },
  {
    title: "24/7 Availability",
    detail:
      "Flexible studio access to accommodate different shooting schedules.",
  },
  {
    title: "Wi-Fi Access",
    detail:
      "Wi-Fi available for internet browsing and quick file sharing.",
  },
  {
    title: "Air Conditioning",
    detail:
      "Air-conditioned space for a comfortable shooting experience.",
  },
  {
    title: "Music System",
    detail:
      "Built-in music system for audio playback during shoots.",
  },
  {
    title: "Power Backup",
    detail:
      "Backup power support for uninterrupted shoots and lighting.",
  },
  {
    title: "Spacious & Comfortable",
    detail:
      "Spacious studio with comfortable seating and setup.",
  },
] as const;
