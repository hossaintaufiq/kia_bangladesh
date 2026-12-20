import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import BrandExperience from "@/components/pages/BrandExperience";
import { PAGE_SEO } from "@/data/site/seo";

export const metadata: Metadata = PAGE_SEO.brand;

export default function BrandPage() {
  return (
    <>
      <BrandExperience />
      <Footer />
    </>
  );
}
