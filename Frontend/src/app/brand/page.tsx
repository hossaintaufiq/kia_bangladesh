import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import BrandExperience from "@/components/pages/BrandExperience";

export const metadata: Metadata = {
  title: "Brand | Kia Bangladesh",
  description:
    "Explore Kia Brand — Brand Logo Story, Who We Are (Meghna Automobiles Ltd. since 1996), Brand Heritage since 1944, Our Movement, and Brand Stories.",
};

export default function BrandPage() {
  return (
    <>
      <BrandExperience />
      <Footer />
    </>
  );
}
