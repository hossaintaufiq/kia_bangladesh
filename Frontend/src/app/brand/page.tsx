import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import BrandExperience from "@/components/pages/BrandExperience";
import { pageSeo } from "@/lib/cms";

export const generateMetadata = (): Promise<Metadata> => pageSeo("brand");

export default function BrandPage() {
  return (
    <>
      <BrandExperience />
      <Footer />
    </>
  );
}
