// Client services catalog. Prices in EUR, VAT (21%) not included.
// Keep this in sync with the chatbot config in the ai-receptionist repo
// (configs/businesses.ts → swforhumans).

export type Service = {
  name: string;
  price: string;
  body: string;
  demo?: { label: string; href: string }[];
};

export type ServiceGroup = {
  id: string;
  title: string;
  intro?: string;
  items: Service[];
};

/** Base URL of the deployed ai-receptionist app (set in Vercel/Netlify env). */
export const RECEPTIONIST_URL = process.env.NEXT_PUBLIC_RECEPTIONIST_URL?.replace(/\/$/, "") || "";

export const aiServices: Service[] = [
  {
    name: "AI Website Receptionist",
    price: "€79/mo",
    body: "A chat assistant on your site that knows your services, prices, hours and policies. It answers customers 24/7 in Spanish and English and sends booking requests or enquiries to your WhatsApp or email. It only answers from what you give it.",
    demo: RECEPTIONIST_URL
      ? [
          { label: "Tattoo studio demo", href: `${RECEPTIONIST_URL}/demo/tattoo` },
          { label: "Hair salon demo", href: `${RECEPTIONIST_URL}/demo/salon` },
        ]
      : undefined,
  },
  {
    name: "AI Phone Receptionist",
    price: "€149/mo",
    body: "Answers your phone with Spanish and English voices, handles the common questions and books appointments, so you don't have to stop work to pick up.",
  },
  {
    name: "Review Reply Drafts",
    price: "€29/mo",
    body: "Drafts a reply to every Google review in your voice. You approve each one before it's posted.",
  },
];

export const serviceGroups: ServiceGroup[] = [
  {
    id: "web",
    title: "Website",
    items: [
      { name: "Website Hosting & Care", price: "€79/mo", body: "Hosting, SSL, daily backups, 24/7 monitoring and monthly content updates. The base for every client." },
      { name: "Site Migration", price: "from €249", body: "Move off Wix, Squarespace, GoDaddy or a neglected WordPress to a fast, modern site. One-time." },
      { name: "Managed Email", price: "€9/inbox/mo", body: "Professional email on your own domain." },
    ],
  },
  {
    id: "growth",
    title: "Growth",
    items: [
      { name: "Booking & Scheduling", price: "€29/mo", body: "Online booking on your site, synced to your calendar." },
      { name: "Local SEO", price: "€149/mo", body: "Google Business Profile, citations, schema and reviews." },
      { name: "Review Automation", price: "€39/mo", body: "Asks for a Google review after each visit and alerts you to anything under 4 stars." },
      { name: "Analytics + Monthly Report", price: "€19/mo", body: "Privacy-friendly, so no cookie banner needed." },
    ],
  },
  {
    id: "legal",
    title: "Legal (Spain)",
    items: [
      { name: "Cookie Banner & Consent", price: "€12/mo", body: "RGPD, LSSI and AEPD compliant." },
      { name: "Privacy Policy + Legal Notice", price: "€9/mo", body: "Kept up to date and versioned." },
    ],
  },
];

export const bundles: Service[] = [
  { name: "Essential", price: "€99/mo", body: "Hosting & Care, 1 email inbox, off-site backups." },
  { name: "Growth", price: "€269/mo", body: "Essential plus Booking, Local SEO and Analytics." },
  { name: "Pro", price: "€399/mo", body: "Growth plus the AI Website Receptionist, Review Automation and a status page." },
];

export const promises = [
  "Month-to-month. No lock-in.",
  "No setup fee on subscriptions.",
  "Your data is yours.",
  "Cancel in one click.",
];
