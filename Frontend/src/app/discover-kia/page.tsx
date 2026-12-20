import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import DiscoverKiaExperience from "@/components/pages/DiscoverKiaExperience";
import { pageSeo } from "@/lib/cms";

export const generateMetadata = (): Promise<Metadata> => pageSeo("discoverKia");

export default function DiscoverKiaPage() {
  return (
    <>
      <DiscoverKiaExperience />
      <Footer />
    </>
  );
}
