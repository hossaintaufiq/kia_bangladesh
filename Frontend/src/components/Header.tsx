"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Logo from "./Logo";
import { NAV, NAV_LEFT, NAV_RIGHT } from "@/lib/content";
import type { VehicleCategory } from "@/data/vehicles/types";

export type MenuVehicle = {
  slug: string;
  name: string;
  category: VehicleCategory;
  image: string;
};

export default function Header({ vehicles: models }: { vehicles: MenuVehicle[] }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [vehicles, setVehicles] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname?.startsWith("/admin");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 48);
    setHidden(y > prev && y > 260 && !menu);
  });

  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  if (isAdmin) return null;

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={() => setVehicles(false)}
        onKeyDown={(e) => e.key === "Escape" && setVehicles(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,color] duration-500 ${
          vehicles ? "bg-white text-midnight" : "text-white"
        } ${
          vehicles ? "" : solid || menu ? "bg-midnight/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-6 xl:grid xl:grid-cols-[1fr_auto_1fr] md:h-[84px] md:px-12">
          <button
            type="button"
            aria-label={pathname === "/" ? "Kia, back to top" : "Kia, home"}
            onClick={() =>
              pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : router.push("/")
            }
            className="-m-2 p-2 xl:order-2"
          >
            <Logo />
          </button>

          <nav aria-label="Primary" className="hidden xl:order-1 xl:block">
            <ul className="flex items-center gap-10">
              {NAV_LEFT.map((item) => (
                <li key={item.label}>
                  {item.label === "Vehicles" ? (
                    <button
                      type="button"
                      aria-expanded={vehicles}
                      aria-controls="vehicles-menu"
                      onMouseEnter={() => setVehicles(true)}
                      onFocus={() => setVehicles(true)}
                      onClick={() => setVehicles((v) => !v)}
                      className="link-draw pb-1 text-[17px] font-bold"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onMouseEnter={() => setVehicles(false)}
                      className={`link-draw pb-1 text-[17px] font-bold ${
                        pathname === item.href ? "border-b-2 border-kia-red" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-10 xl:order-3">
            <nav aria-label="Secondary" className="hidden xl:block">
              <ul className="flex items-center gap-10">
                {NAV_RIGHT.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onMouseEnter={() => setVehicles(false)}
                      className={`link-draw pb-1 text-[17px] font-bold ${
                        pathname === item.href ? "border-b-2 border-kia-red" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/test-drive"
                onClick={() => setVehicles(false)}
                className={`btn btn-md !hidden md:!inline-flex ${vehicles ? "btn-dark" : "btn-light"}`}
              >
                Book a test drive
              </Link>
              <button
                type="button"
                onClick={() => setMenu((m) => !m)}
                aria-expanded={menu}
                aria-controls="mobile-menu"
                className="relative -mr-2 flex h-11 w-11 items-center justify-center xl:hidden"
              >
                <span className="sr-only">
                  {menu ? "Close menu" : "Open menu"}
                </span>
                <span
                  aria-hidden
                  className={`absolute h-px w-6 bg-white transition-transform duration-500 ease-premium ${
                    menu ? "rotate-45" : "-translate-y-[5px]"
                  }`}
                />
                <span
                  aria-hidden
                  className={`absolute h-px w-6 bg-white transition-transform duration-500 ease-premium ${
                    menu ? "-rotate-45" : "translate-y-[5px]"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {vehicles && (
          <div
            id="vehicles-menu"
            className="absolute inset-x-0 top-full hidden max-h-[82vh] overflow-y-auto border-t border-midnight/20 bg-white text-midnight shadow-lg xl:block"
          >
            <div className="mx-auto max-w-[1600px] space-y-7 px-12 py-8">
              {/* Row 1: SUV */}
              {(() => {
                const suvs = models.filter((m) => m.category === "SUV");
                if (suvs.length === 0) return null;
                return (
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-[12px] font-bold uppercase tracking-wider text-ash">
                        SUV
                      </p>
                      <Link
                        href="/vehicles"
                        onClick={() => setVehicles(false)}
                        className="link-draw pb-0.5 text-sm font-bold text-midnight"
                      >
                        View all vehicles &amp; compare →
                      </Link>
                    </div>
                    <ul className="mt-3 grid grid-cols-4 gap-8">
                      {suvs.map((m) => (
                        <li key={m.slug}>
                          <Link
                            href={`/vehicles/${m.slug}`}
                            onClick={() => setVehicles(false)}
                            className="group block text-left"
                          >
                            <div className="relative flex h-[96px] w-full max-w-[220px] items-center justify-start">
                              <Image
                                src={m.image}
                                alt=""
                                width={220}
                                height={96}
                                className="max-h-[92px] w-auto object-contain transition-transform duration-300 ease-premium group-hover:scale-105"
                              />
                            </div>
                            <span className="mt-2.5 block text-[15px] font-bold group-hover:underline group-focus-visible:underline">
                              {m.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })()}

              {/* Row 2: MPV, Sedan & PBV side by side so all 8 models fit without scrolling */}
              <div className="grid grid-cols-4 gap-8 border-t border-midnight/10 pt-6">
                {(["MPV", "Sedan", "PBV"] as const).map((category) => {
                  const items = models.filter((m) => m.category === category);
                  if (items.length === 0) return null;
                  const colSpan =
                    items.length >= 2 ? "col-span-2" : "col-span-1";
                  return (
                    <div key={category} className={colSpan}>
                      <p className="text-[12px] font-bold uppercase tracking-wider text-ash">
                        {category}
                      </p>
                      <ul
                        className={`mt-3 grid gap-8 ${
                          items.length >= 2 ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {items.map((m) => (
                          <li key={m.slug}>
                            <Link
                              href={`/vehicles/${m.slug}`}
                              onClick={() => setVehicles(false)}
                              className="group block text-left"
                            >
                              <div className="relative flex h-[96px] w-full max-w-[220px] items-center justify-start">
                                <Image
                                  src={m.image}
                                  alt=""
                                  width={220}
                                  height={96}
                                  className="max-h-[92px] w-auto object-contain transition-transform duration-300 ease-premium group-hover:scale-105"
                                />
                              </div>
                              <span className="mt-2.5 block text-[15px] font-bold group-hover:underline group-focus-visible:underline">
                                {m.name}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-midnight px-6 pb-10 pt-28 text-white xl:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.08 + i * 0.05,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenu(false)}
                    className="block py-2 text-left text-[2.4rem] font-light leading-tight tracking-tight"
                  >
                    {item.label}
                  </Link>
                  {item.label === "Vehicles" && (
                    <div className="mb-3 grid grid-cols-2 gap-x-4 gap-y-1 pl-4">
                      {models.map((m) => (
                        <Link
                          key={m.slug}
                          href={`/vehicles/${m.slug}`}
                          onClick={() => setMenu(false)}
                          className="block py-1 text-left text-lg font-bold text-white/85 hover:text-white"
                        >
                          {m.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/test-drive"
                onClick={() => setMenu(false)}
                className="btn btn-light w-full"
              >
                Book a test drive
              </Link>
              <Link
                href="/showroom"
                onClick={() => setMenu(false)}
                className="btn btn-dark w-full border border-white/25"
              >
                Visit flagship showroom
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
