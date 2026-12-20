"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const KIA_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: KIA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxHero({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  children,
  minHeight = "min-h-[82svh]",
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
  minHeight?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.03, 1.12]);

  return (
    <section
      ref={ref}
      className={`relative flex ${minHeight} items-end overflow-hidden bg-midnight text-white`}
    >
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.92)_0%,rgba(5,20,31,0.3)_55%,rgba(5,20,31,0.52)_100%)]"
      />
      <div className="relative mx-auto w-full max-w-[1600px] px-6 min-[375px]:px-[31px] pb-16 pt-36 md:px-16 lg:px-12 md:pb-24">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: KIA_EASE }}
          className="text-xs font-bold uppercase tracking-widest text-white/70"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: KIA_EASE }}
          className="mt-4 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.95] tracking-[-0.035em]"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: KIA_EASE }}
          className="mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.5rem)] font-light leading-relaxed text-white/85"
        >
          {subtitle}
        </motion.p>
        {children && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: KIA_EASE }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
