import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VehiclePage from "@/components/vehicle/VehiclePage";
import NewModelPage from "@/components/vehicle/NewModelPage";
import { getSite } from "@/lib/cms";
import { hasBuiltInMedia } from "@/lib/site-content";

type Props = { params: Promise<{ slug: string }> };

const findVehicle = async (slug: string) => (await getSite()).vehicles.find((v) => v.slug === slug);

export async function generateStaticParams() {
  return (await getSite()).vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = await findVehicle(slug);
  if (!v) return {};
  return { title: `Kia ${v.name} | Kia Bangladesh`, description: v.metaDescription };
}

async function Vehicle({ params }: Props) {
  const { slug } = await params;
  const v = await findVehicle(slug);
  if (!v) notFound();
  return hasBuiltInMedia(v.slug) ? <VehiclePage vehicle={v} /> : <NewModelPage vehicle={v} />;
}

// Reading params happens inside Suspense so every listed vehicle is prerendered
// and an unknown address still resolves to the not-found page.
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-midnight" />}>
      <Vehicle params={params} />
    </Suspense>
  );
}
