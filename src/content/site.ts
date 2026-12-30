export const SITE = {
  name: "Trevs Design",
  shortName: "Trevs Design",
  legalName: "Trevs Design",
  url: "https://trevsdesign.vercel.app",
  tagline: "Independent graphic design + web development studio",
  headline: "Posters that stop people. Websites that get them to act.",
  intro: "We design brands, campaigns and websites for businesses in Nigeria and abroad. Trevor leads every project.",
  founder: "Trevor Orji",
  email: "orjiuchechitrevor@gmail.com",
  phoneDisplay: "0814 443 8584",
  phoneIntl: "+2348144438584",
  whatsappNumber: "2348144438584",
  locationNote: "Nigeria + Worldwide",
  description:
    "Trevs Design creates high-converting websites, memorable brands and campaign graphics for ambitious Nigerian and international businesses.",
} as const;

export const WHATSAPP_MESSAGE =
  "Hello Trevs Design, I would like to discuss a project.";
export const WHATSAPP_PAID_CALL_MESSAGE =
  "Hello Trevs Design, I have paid for a 30-minute creative call.";
export const WHATSAPP_PAYMENT_MESSAGE =
  "Hello Trevs Design, I have sent the money.";

export function whatsappLink(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const EMAIL_LINK = `mailto:${SITE.email}`;

export const BANK = {
  accountNumber: "5174477903",
  bankName: "Moniepoint MFB",
  bankNameFull: "MONIEPOINT MICROFINANCE BANK",
  accountName: "FAITHWIN NGOZI ORJI",
  officialLine: "This is the studio's official receiving account.",
} as const;

export const PAID_CALL = {
  name: "Paid 30-minute creative call",
  price: 15000,
  duration: "30 minutes",
  summary:
    "A focused session for businesses that need a second opinion on positioning, brand direction, website structure or campaign priorities.",
  adviceNote: "This is advice and direction, not a full design or development project.",
  covers: [
    "Your current business goal",
    "The clearest visual or digital priority",
    "What to do before commissioning a full project",
    "A practical next-step recommendation",
  ],
  flow: [
    {
      title: "Make the payment",
      text: "Transfer ₦15,000 to the studio's official receiving account.",
    },
    {
      title: "Send confirmation",
      text: "Send your payment confirmation through the form on /book, by WhatsApp or by email.",
    },
    {
      title: "Choose a call time",
      text: "We reply on WhatsApp or email with available times and a meeting link once we have checked the bank.",
    },
  ],
} as const;

export const NAV = {
  rail: [
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Price" },
    { href: "/process", label: "Process" },
    { href: "/about", label: "About" },
    { href: "/notes", label: "Notes" },
    { href: "/faq", label: "FAQ" },
  ],
  secondary: [
    { href: "/estimate", label: "Estimate" },
    { href: "/book", label: "Book a call" },
    { href: "/pay", label: "Pay" },
  ],
} as const;

export const CONTACT_CHANNELS = {
  whatsapp: whatsappLink(),
  email: EMAIL_LINK,
} as const;

export const LEGACY_REDIRECTS: { source: string; destination: string; permanent: boolean }[] = [
  { source: "/index.html", destination: "/", permanent: true },
  { source: "/TREVS DESIGN.html", destination: "/", permanent: true },
  { source: "/TREVS%20DESIGN.html", destination: "/", permanent: true },
  { source: "/about.html", destination: "/about", permanent: true },
  { source: "/services.html", destination: "/services", permanent: true },
  { source: "/work.html", destination: "/work", permanent: true },
  { source: "/pricing.html", destination: "/pricing", permanent: true },
  { source: "/web-design.html", destination: "/services/web", permanent: true },
  { source: "/branding.html", destination: "/services/brand", permanent: true },
  { source: "/graphics.html", destination: "/services/campaign", permanent: true },
  { source: "/process.html", destination: "/process", permanent: true },
  { source: "/faq.html", destination: "/faq", permanent: true },
  { source: "/blog.html", destination: "/notes", permanent: true },
  { source: "/contact.html", destination: "/contact", permanent: true },
  { source: "/booking.html", destination: "/book", permanent: true },
  { source: "/privacy.html", destination: "/privacy", permanent: true },
  { source: "/terms.html", destination: "/terms", permanent: true },
  { source: "/payment.html", destination: "/pay", permanent: true },
  { source: "/bank-transfer.html", destination: "/pay", permanent: true },
  { source: "/enquiry.html", destination: "/contact", permanent: true },
  { source: "/thank-you.html", destination: "/contact?sent=1", permanent: true },
  { source: "/testimonials.html", destination: "/about", permanent: true },
  { source: "/davy.html", destination: "/work", permanent: true },
];
