import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import ShowroomExperience from "@/components/pages/ShowroomExperience";

export const metadata: Metadata = {
  title: "Showroom | Kia Bangladesh",
  description:
    "Visit Kia Bangladesh's flagship showroom and authorized service centre operated by Meghna Automobiles Ltd. at 222, Tejgaon-Gulshan Link Road, Dhaka-1208.",
};

export default function ShowroomPage() {
  return (
    <>
      <ShowroomExperience />
      <Footer />
    </>
  );
}
