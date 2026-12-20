import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import DiscoverKiaExperience from "@/components/pages/DiscoverKiaExperience";
import { PAGE_SEO } from "@/data/site/seo";

export const metadata: Metadata = PAGE_SEO.discoverKia;

export default function DiscoverKiaPage() {
  return (
    <>
      <DiscoverKiaExperience />
      <Footer />
    </>
  );
}
