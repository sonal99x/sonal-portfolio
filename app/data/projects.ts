export type Project = {
  name: string;
  desc: string;
  stack: string;
  href?: string;
  image?: string;
};

export const PROJECTS: Project[] = [
  { name: "Greenfield Global", desc: "Brand site for a Sri Lankan exporter of premium natural products: Ceylon cinnamon, spices, coconut, cocoa and kithul treacle.", stack: "Web app", href: "https://greenfglobal.com", image: "/projects/greenfield.jpg" },
  { name: "Deetage", desc: "E-commerce storefront for an active and lifestyle wear brand, with men's and women's collections, customer accounts and a cart.", stack: "E-commerce · Next.js · PostgreSQL", href: "https://deetage.lk", image: "/projects/deetage.jpg" },
  { name: "Velora", desc: "Fashion e-commerce storefront for a modern luxury clothing brand, with a lookbook and collection pages.", stack: "E-commerce · Web app", href: "https://velora-clothing-five.vercel.app/", image: "/projects/velora.jpg" },
  { name: "Ceylon Drift", desc: "Luxury travel site for curated Sri Lanka journeys: private safaris, lagoon sunsets and concierge-planned tours.", stack: "Next.js 14 · Vercel", href: "https://ceylon-drift.vercel.app", image: "/projects/ceylon.jpg" },
  { name: "Deneth Silva", desc: "Personal-brand site for a Sri Lanka-based personal trainer, with coaching programmes, fitness calculators, an FAQ and WhatsApp booking.", stack: "Web app · Next.js", href: "https://denethsilva.lk", image: "/projects/deneth.jpg" },
  { name: "Sath Hiru Fireworks", desc: "Corporate site for a licensed fireworks manufacturer and distributor, covering their product range and dealer network.", stack: "Web app · Next.js", href: "https://sathhirufireworks.com", image: "/projects/sathhiru.jpg" },
  { name: "RS Interiors", desc: "Website for a luxury interior design and bespoke furniture studio, built to showcase their corporate and commercial portfolio.", stack: "Web app · Next.js · Tailwind CSS", href: "https://rsinteriorslk.com", image: "/projects/rs.jpg" },
  { name: "Lanka Relief", desc: "Emergency relief platform that connects donors directly with verified victims, with a Sinhala, Tamil and English interface and WhatsApp integration.", stack: "MERN · WhatsApp integration", href: "https://lanka-relief.vercel.app/", image: "/projects/lankarelief.jpg" },
  { name: "creator.lk", desc: "Social media and freelance marketplace platform. I built the microservice backend and improved the Next.js frontend.", stack: "Next.js · Node.js · PostgreSQL · Docker", href: "https://creator.lk" },
  { name: "ReGo", desc: "Sri Lankan online marketplace for buying and selling goods and services, with listings, search filtering and SEO.", stack: "Next.js · React · TypeScript", href: "https://rego.lk" },
];
