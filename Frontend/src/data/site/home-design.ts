export type Tile = { title: string; href: string; image: string; className: string; sizes: string };

export const TILES: Tile[] = [
  {
    title: "Opposites United",
    href: "/design#opposites-united",
    image: "/kia/design-1.webp",
    className: "aspect-[4/5] md:col-span-7 md:row-span-2 md:aspect-auto",
    sizes: "(min-width: 768px) 58vw, 100vw",
  },
  {
    title: "Meet the creators",
    href: "/design#creators",
    image: "/kia/design-2.webp",
    className: "aspect-[4/3] md:col-span-5 md:aspect-auto",
    sizes: "(min-width: 768px) 42vw, 100vw",
  },
  {
    title: "Inspiration from nature",
    href: "/design#nature",
    image: "/kia/design-3.webp",
    className: "aspect-[4/3] md:col-span-5 md:aspect-auto",
    sizes: "(min-width: 768px) 42vw, 100vw",
  },
];
