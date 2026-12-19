import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import DiscoverKiaExperience from "@/components/pages/DiscoverKiaExperience";

export const metadata: Metadata = {
  title: "Discover Kia | Movement that Inspires | Kia Bangladesh",
  description:
    "Discover Kia Bangladesh — heritage since 1944, Meghna Automobiles Ltd. since 1996, Opposites United design, Plan S electrification and FIFA World Cup 2026.",
};

export default function DiscoverKiaPage() {
  return (
    <>
      <DiscoverKiaExperience />
      <Footer />
    </>
  );
}
