import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import ServiceExperience from "@/components/pages/ServiceExperience";

export const metadata: Metadata = {
  title: "Service | Kia Promise to Care | Kia Bangladesh",
  description:
    "Kia Bangladesh Authorized Service by Meghna Automobiles Ltd. — Kia Promise to Care, My Convenience maintenance packages, 3-Year / 100,000 km warranty and online booking.",
};

export default function ServicePage() {
  return (
    <>
      <ServiceExperience />
      <Footer />
    </>
  );
}
