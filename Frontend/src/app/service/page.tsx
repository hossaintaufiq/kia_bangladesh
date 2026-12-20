import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import ServiceExperience from "@/components/pages/ServiceExperience";
import { PAGE_SEO } from "@/data/site/seo";

export const metadata: Metadata = PAGE_SEO.service;

export default function ServicePage() {
  return (
    <>
      <ServiceExperience />
      <Footer />
    </>
  );
}
