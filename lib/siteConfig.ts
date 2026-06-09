/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  GROUNDWORK — Site Configuration                                ║
 * ║  Edit this file to customize the template for your business.    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * This is the single source of truth for your business identity,
 * services, service areas, and content. All components pull from here.
 */

// ─── Business Identity ───────────────────────────────────────────────────────

export const BUSINESS = {
  name: "ProClean Services",
  tagline: "Your Trusted Home Services Experts",
  description:
    "Professional home services for residential and commercial properties. Quality workmanship, transparent pricing, and results that speak for themselves.",
  phone: "(555) 123-4567",
  email: "hello@example.com",
  address: {
    street: "123 Main Street",
    city: "Atlanta",
    state: "GA",
    zip: "30301",
    lat: 33.749,
    lng: -84.388,
  },
  hours: {
    weekday: "7:00 AM – 7:00 PM",
    saturday: "8:00 AM – 5:00 PM",
    sunday: "Closed",
  },
  domain: "https://example.com",
} as const;

// ─── Brand Colors ────────────────────────────────────────────────────────────
// These map to CSS custom properties in globals.css.
// Change the hex values there to match your brand.

export const BRAND = {
  accent: "#2e7d32", // Primary brand color (green by default)
  accentDark: "#1b5e20", // Darker shade for hover states
} as const;

// ─── Services ────────────────────────────────────────────────────────────────

export type ServiceId = (typeof SERVICES)[number]["id"];

export const SERVICES = [
  {
    id: "residential",
    label: "Residential",
    shortDescription:
      "Complete home exterior services including cleaning, repair, and maintenance for houses of all sizes.",
    icon: "Home" as const,
  },
  {
    id: "commercial",
    label: "Commercial",
    shortDescription:
      "Professional-grade services for offices, retail spaces, HOAs, and multi-unit properties.",
    icon: "Building2" as const,
  },
  {
    id: "driveways-patios",
    label: "Driveways & Patios",
    shortDescription:
      "Restore your hardscapes to like-new condition. Concrete, pavers, stone, and more.",
    icon: "CarFront" as const,
  },
  {
    id: "roofing",
    label: "Roofing",
    shortDescription:
      "Roof cleaning, moss removal, gutter maintenance, and soft-wash treatments to extend roof life.",
    icon: "HardHat" as const,
  },
  {
    id: "landscaping",
    label: "Landscaping",
    shortDescription:
      "Lawn care, garden design, hardscaping, and seasonal maintenance to keep your property looking sharp.",
    icon: "TreePine" as const,
  },
] as const;

// ─── Service Areas ───────────────────────────────────────────────────────────

export const SERVICE_AREAS = [
  "Atlanta",
  "Sandy Springs",
  "Roswell",
  "Alpharetta",
  "Marietta",
  "Decatur",
  "Buckhead",
  "Midtown",
  "Dunwoody",
  "Kennesaw",
  "Smyrna",
  "Brookhaven",
] as const;

// ─── Testimonials ────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    location: "Sandy Springs",
    rating: 5,
    text: "Absolutely incredible results. The team was professional, on time, and our property looks brand new. Best service in the area!",
  },
  {
    name: "James T.",
    location: "Roswell",
    rating: 5,
    text: "Got a quote online in minutes and it was spot-on. The work was flawless. Already recommended them to three neighbors.",
  },
  {
    name: "Maria G.",
    location: "Decatur",
    rating: 5,
    text: "They transformed our property — it looks 10 years younger. Eco-friendly products were important to us and they delivered without compromise.",
  },
  {
    name: "Robert K.",
    location: "Midtown",
    rating: 5,
    text: "We use them for our commercial property quarterly. Consistent, reliable, and they always leave the place spotless. Can't recommend them enough.",
  },
];

// ─── How It Works Steps ──────────────────────────────────────────────────────

export const PROCESS_STEPS = [
  {
    number: "01",
    icon: "Zap" as const,
    title: "Get a Free Quote",
    description:
      "Fill out our quick form with your property details and preferred services. You'll get a transparent, no-obligation quote — no waiting around.",
  },
  {
    number: "02",
    icon: "CalendarCheck" as const,
    title: "Book Your Appointment",
    description:
      "Pick a date and time that works for you. We offer flexible weekday and weekend availability and will confirm everything upfront.",
  },
  {
    number: "03",
    icon: "CheckCircle" as const,
    title: "We Handle the Rest",
    description:
      "Our crew arrives on time, fully equipped. You'll get a heads-up before we start and a walkthrough when we're done. That simple.",
  },
];

// ─── Trust Badges ────────────────────────────────────────────────────────────

export const TRUST_BADGES = [
  { icon: "Zap" as const, label: "Fast Quotes" },
  { icon: "Star" as const, label: "5-Star Rated" },
  { icon: "Leaf" as const, label: "Eco-Friendly" },
  { icon: "Award" as const, label: "Satisfaction Guaranteed" },
];

// ─── Differentiators (Why Choose Us) ─────────────────────────────────────────

export const DIFFERENTIATORS = [
  {
    icon: "Leaf" as const,
    title: "Eco-Friendly Products",
    description:
      "Biodegradable, safe solutions that protect your landscaping, pets, and the environment.",
  },
  {
    icon: "Shield" as const,
    title: "Fully Licensed & Insured",
    description:
      "Comprehensive liability insurance for your complete peace of mind on every job.",
  },
  {
    icon: "Zap" as const,
    title: "Fast Online Quotes",
    description:
      "Get a transparent quote online in minutes — no phone tag, no waiting.",
  },
  {
    icon: "ThumbsUp" as const,
    title: "Satisfaction Guarantee",
    description:
      "Not happy with the results? We'll come back and make it right at no additional cost.",
  },
];

// ─── Stats ───────────────────────────────────────────────────────────────────

export const STATS = [
  { value: 500, prefix: "", suffix: "+", label: "Jobs Completed" },
  { value: 5.0, prefix: "", suffix: "", label: "Star Rating", decimals: 1 },
  { value: 100, prefix: "", suffix: "%", label: "Satisfaction Rate" },
];

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export const FAQ_ITEMS = [
  {
    question: "What areas do you serve?",
    answer:
      "We serve the greater metro area including all surrounding suburbs. Enter your address in our quote form to confirm coverage.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Use our online quote form — just enter your address, select your service, and you'll receive a transparent estimate. No obligation.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. We carry comprehensive general liability insurance and all required local licenses. Proof of insurance is available upon request.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "You can cancel or reschedule with at least 24 hours notice at no charge. Same-day cancellations may incur a small trip fee.",
  },
  {
    question: "Do you offer recurring service plans?",
    answer:
      "Absolutely. We offer weekly, bi-weekly, monthly, and quarterly maintenance plans at discounted rates. Ask us for details.",
  },
];
