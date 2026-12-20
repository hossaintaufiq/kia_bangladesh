import Link from "next/link";
import Brochure from "./Brochure";
import { getSite } from "@/lib/cms";

const ICONS = {
  brochure: "M6 3h9l4 4v14H6V3Zm9 0v4h4M9 11h7M9 14h7M9 17h7",
  drive: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-9 1c3-1.5 5.5-2 9-2s6 .5 9 2M10.5 13.5 9 20.5m4.5-7 1.5 7",
  dealer: "M12 14s4-4 4-7a4 4 0 0 0-8 0c0 3 4 7 4 7Zm0-8v2M7 12l-4 2v7l6-3 6 3 6-3v-7l-4-2",
  quote: "M6 3h9l4 4v14H6V3Zm9 0v4h4M9 12h7M9 16h7",
  warranty: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3.5 9 2.5 2.5 4.5-5",
};

/** Car Information links under the hero (Kia WSG, product page). */
export default async function CarInformation({ slug, name }: { slug: string; name: string }) {
  const links = [
    { icon: ICONS.drive, label: "Request a Test Drive", href: `/test-drive?model=${slug}` },
    { icon: ICONS.dealer, label: "Find a Dealer", href: "/showroom#locations" },
    { icon: ICONS.quote, label: "Request a Quote", href: "/showroom#contact" },
    { icon: ICONS.warranty, label: "Warranty", href: "/service#warranty" },
  ];
  const brochure = (await getSite()).brochures.includes(slug);
  const item =
    "group flex w-full cursor-pointer items-center gap-5 py-5 text-sm font-bold text-midnight md:flex-col md:gap-4 md:py-9 md:text-center";
  const content = (icon: string, label: string) => (
    <>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 md:h-9 md:w-9" aria-hidden>
        <path d={icon} />
      </svg>
      <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
        <span aria-hidden>&rsaquo; </span>
        {label}
      </span>
    </>
  );
  return (
    <nav aria-label="Car information" className="border-b border-midnight/10 bg-white">
      <ul
        className={`mx-auto grid max-w-[1300px] divide-y divide-midnight/10 px-6 min-[375px]:px-[31px] md:divide-x md:divide-y-0 md:px-16 lg:px-12 ${brochure ? "md:grid-cols-5" : "md:grid-cols-4"}`}
      >
        {brochure && (
          <li>
            <Brochure slug={slug} name={name} className={item}>
              {content(ICONS.brochure, "View a Brochure")}
            </Brochure>
          </li>
        )}
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className={item}>
              {content(l.icon, l.label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
