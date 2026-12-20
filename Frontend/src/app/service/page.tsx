import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import ServiceExperience from "@/components/pages/ServiceExperience";
import { pageSeo } from "@/lib/cms";

export const generateMetadata = (): Promise<Metadata> => pageSeo("service");

export default function ServicePage() {
  return (
    <>
      <ServiceExperience />
      <Footer />
    </>
  );
}
