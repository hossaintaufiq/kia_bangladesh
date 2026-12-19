import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/sections/Footer";
import NewsroomFeed from "@/components/pages/NewsroomFeed";

export const metadata: Metadata = {
  title: "Newsroom | Kia Bangladesh",
  description:
    "Latest announcements, local milestones, ownership guides and global Kia stories from Kia Bangladesh and Kia Worldwide.",
};

export default function NewsroomPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[60svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src="/vehicles/seltos/images/closing.webp"
          alt="Kia Bangladesh Newsroom"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.92)_0%,rgba(5,20,31,0.38)_55%,rgba(5,20,31,0.58)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-36 md:px-12 md:pb-20">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">
            Stories &amp; Announcements
          </p>
          <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] font-light leading-[0.95] tracking-[-0.035em]">
            Newsroom
          </h1>
          <p className="mt-5 max-w-2xl text-[clamp(1.05rem,1.7vw,1.4rem)] font-light leading-relaxed text-white/85">
            Milestones from Kia Bangladesh, practical ownership guides and
            global mobility innovations from Kia Corporation.
          </p>
        </div>
      </section>

      <NewsroomFeed />

      <Footer />
    </main>
  );
}
