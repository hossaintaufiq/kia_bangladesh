import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/cms";

export default async function Cta() {
  const { ctaCards: CARDS } = await getSite();
  return (
    <section className="grid md:grid-cols-2">
      {CARDS.map((c) => (
        <div key={c.title} className="relative min-h-[420px] overflow-hidden bg-midnight text-white md:min-h-[68svh]">
          <Image
            src={c.image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-midnight/45" />
          <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-6 md:p-14">
            <h2 className="text-[clamp(1.625rem,3.6vw,3.6rem)] font-light leading-[1.05] tracking-[-0.02em]">
              {c.title}
            </h2>
            <Link href={c.href} className="btn btn-light mt-7 self-start">
              {c.cta}
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
