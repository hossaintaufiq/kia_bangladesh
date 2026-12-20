import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import ShowroomExperience from "@/components/pages/ShowroomExperience";
import { pageSeo } from "@/lib/cms";

export const generateMetadata = (): Promise<Metadata> => pageSeo("showroom");

export default function ShowroomPage() {
  return (
    <>
      <ShowroomExperience />
      <Footer />
    </>
  );
}
