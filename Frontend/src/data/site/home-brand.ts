export type Card = { title: string; href: string; text: string; image: string; className: string; sizes: string };

export const CARDS: Card[] = [
  {
    title: "Who we are",
    href: "/brand#who-we-are",
    text: "Meghna Automobiles Ltd. — bringing Kia's movement that inspires to Bangladesh since 1996.",
    image: "/kia/brand-1.webp",
    className: "aspect-[4/5] md:col-span-7 md:row-span-2 md:aspect-auto",
    sizes: "(min-width: 768px) 58vw, 100vw",
  },
  {
    title: "Brand heritage",
    href: "/brand#heritage",
    text: "Explore Kia's global heritage since 1944 and Bangladesh milestones.",
    image: "/kia/brand-2.webp",
    className: "aspect-[4/3] md:col-span-5 md:aspect-auto",
    sizes: "(min-width: 768px) 42vw, 100vw",
  },
  {
    title: "Kia and FIFA",
    href: "/brand#fifa",
    text: "Kia's commitment to sport through its global partnership with FIFA.",
    image: "/kia/brand-3.webp",
    className: "aspect-[4/3] md:col-span-5 md:aspect-auto",
    sizes: "(min-width: 768px) 42vw, 100vw",
  },
];
