import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import ShowroomExperience from "@/components/pages/ShowroomExperience";
import { PAGE_SEO } from "@/data/site/seo";

export const metadata: Metadata = PAGE_SEO.showroom;

export default function ShowroomPage() {
  return (
    <>
      <ShowroomExperience />
      <Footer />
    </>
  );
}
