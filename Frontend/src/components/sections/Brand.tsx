import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/cms";

export default async function Brand() {
  const { brandCards: CARDS } = await getSite();
  return (
    <section className="bg-white px-6 min-[375px]:px-[31px] py-28 md:px-16 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="mb-14 max-w-3xl text-[clamp(2.2rem,4.4vw,4.4rem)] font-light leading-[1.04] tracking-[-0.022em] md:mb-20">
          More than a carmaker
        </h2>
        <div className="grid gap-3 md:h-[min(84svh,860px)] md:grid-cols-12 md:grid-rows-2">
          {CARDS.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className={`group relative block overflow-hidden bg-midnight text-left text-white ${c.className}`}
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes={c.sizes}
                className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-105 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-midnight/5 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 block p-6 md:p-9">
                <span className="block text-3xl font-light tracking-tight md:text-4xl">{c.title}</span>
                <span className="mt-3 block max-w-md text-base font-light leading-relaxed text-white/85 md:text-lg">
                  {c.text}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
