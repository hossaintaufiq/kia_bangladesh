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

export const FOOTER_GROUPS: readonly FooterGroup[] = [
  {
    title: "Vehicles",
    links: [
      { label: "All vehicles", href: "/vehicles" },
      { label: "SUV lineup", href: "/vehicles?category=SUV" },
      { label: "MPV & family", href: "/vehicles?category=MPV" },
      { label: "Purpose built (PV5)", href: "/vehicles/pv5" },
      { label: "Compare models", href: "/vehicles#compare" },
    ],
  },
  {
    title: "Discover Kia",
    links: [
      { label: "Discover Kia", href: "/discover-kia" },
      { label: "Who we are", href: "/brand#who-we-are" },
      { label: "Opposites United design", href: "/discover-kia#design" },
      { label: "Plan S & innovation", href: "/discover-kia#innovation" },
      { label: "Newsroom", href: "/newsroom" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Kia Promise to Care", href: "/service" },
      { label: "My Convenience packages", href: "/service#packages" },
      { label: "Warranty (3 Years / 100k km)", href: "/service#warranty" },
      { label: "Book a service", href: "/service#booking" },
    ],
  },
  {
    title: "Kia Bangladesh",
    links: [
      { label: "Flagship showroom", href: "/showroom" },
      { label: "Contact us", href: "/showroom#contact" },
      { label: "Corporate & fleet", href: "/showroom#corporate" },
      { label: "Book a test drive", href: "/test-drive" },
    ],
  },
];

export const SOCIAL: readonly { label: string; href: string; external?: boolean }[] = [
  { label: "Facebook", href: "https://www.facebook.com/kia.bangladesh", external: true },
  { label: "Instagram", href: "https://www.instagram.com/kia.worldwide/", external: true },
  { label: "YouTube", href: "https://www.youtube.com/@KiaWorldwideOfficial", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kia-worldwide/", external: true },
];

export const LEGAL = ["Privacy policy", "Terms of use", "Cookie settings"] as const;
