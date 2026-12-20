"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Logo from "./Logo";
import VehiclesMenu from "./VehiclesMenu";
import { useSite } from "./SiteProvider";
import type { VehicleCategory } from "@/data/vehicles/types";

export type MenuVehicle = {
  slug: string;
  name: string;
  category: VehicleCategory;
  image: string;
};

export default function Header({ vehicles: models }: { vehicles: MenuVehicle[] }) {
  const { nav: NAV } = useSite();
  // Kia WSG: the menu is split either side of the logo.
  const NAV_LEFT = NAV.slice(0, Math.ceil(NAV.length / 2));
  const NAV_RIGHT = NAV.slice(NAV_LEFT.length);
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
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-6 min-[375px]:px-[31px] xl:grid xl:grid-cols-[1fr_auto_1fr] md:h-[84px] md:px-16 lg:px-12">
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
            <ul className="flex items-center gap-10 xl:gap-5 2xl:gap-10">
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
                      className="link-draw whitespace-nowrap pb-1 text-[17px] font-bold xl:text-[15px] 2xl:text-[17px]"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onMouseEnter={() => setVehicles(false)}
                      className={`link-draw whitespace-nowrap pb-1 text-[17px] font-bold xl:text-[15px] 2xl:text-[17px] ${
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

          <div className="flex items-center justify-end gap-10 xl:order-3 xl:gap-5 2xl:gap-10">
            <nav aria-label="Secondary" className="hidden xl:block">
              <ul className="flex items-center gap-10 xl:gap-5 2xl:gap-10">
                {NAV_RIGHT.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onMouseEnter={() => setVehicles(false)}
                      className={`link-draw whitespace-nowrap pb-1 text-[17px] font-bold xl:text-[15px] 2xl:text-[17px] ${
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
                className={`btn btn-sm !hidden md:!inline-flex ${vehicles ? "btn-dark" : "btn-light"}`}
              >
                Book a Test Drive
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
            <VehiclesMenu
              vehicles={models}
              current={pathname?.split("/")[2]}
              onNavigate={() => setVehicles(false)}
            />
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
                Book a Test Drive
              </Link>
              <Link
                href="/showroom"
                onClick={() => setMenu(false)}
                className="btn btn-outline-light w-full"
              >
                Visit Flagship Showroom
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
