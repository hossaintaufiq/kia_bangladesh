export type NavItem = {
  label: string;
  href: string;
};

export const NAV: readonly NavItem[] = [
  { label: "Vehicles", href: "/vehicles" },
  { label: "Brand", href: "/brand" },
  { label: "Service", href: "/service" },
  { label: "Showroom", href: "/showroom" },
  { label: "Discover Kia", href: "/discover-kia" },
  { label: "Newsroom", href: "/newsroom" },
];

// Kia WSG: up to 3 GNB menus on the left and 3 on the right
export const NAV_LEFT = NAV.slice(0, 3);
export const NAV_RIGHT = NAV.slice(3);

export type FooterGroup = {
  title: string;
  links: { label: string; href: string }[];
};

/** Footer sitemap (Kia WSG p.84): four columns, the last one Legal. */
export const FOOTER_GROUPS: readonly FooterGroup[] = [
  {
    title: "Buy",
    links: [
      { label: "All Vehicles", href: "/vehicles" },
      { label: "SUV Lineup", href: "/vehicles?category=SUV" },
      { label: "MPV & Family", href: "/vehicles?category=MPV" },
      { label: "Kia PV5", href: "/vehicles/pv5" },
      { label: "Compare Models", href: "/vehicles#compare" },
      { label: "Find a Dealer", href: "/showroom#locations" },
      { label: "Request a Quote", href: "/showroom#contact" },
      { label: "Request a Test Drive", href: "/test-drive" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Kia Promise to Care", href: "/service" },
      { label: "My Convenience Packages", href: "/service#packages" },
      { label: "Warranty", href: "/service#warranty" },
      { label: "Book a Service", href: "/service#booking" },
    ],
  },
  {
    title: "Discover Kia",
    links: [
      { label: "Our Story", href: "/discover-kia" },
      { label: "Who We Are", href: "/brand#who-we-are" },
      { label: "Design", href: "/discover-kia#design" },
      { label: "Innovation", href: "/discover-kia#innovation" },
      { label: "News", href: "/newsroom" },
    ],
  },
];

export const SOCIAL: readonly { label: string; href: string; external?: boolean }[] = [
  { label: "Facebook", href: "https://www.facebook.com/kia.bangladesh", external: true },
  { label: "Instagram", href: "https://www.instagram.com/kia.worldwide/", external: true },
  { label: "YouTube", href: "https://www.youtube.com/@KiaWorldwideOfficial", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kia-worldwide/", external: true },
];

export const LEGAL = ["Privacy Policy", "Terms of Use", "Cookie Settings"] as const;
