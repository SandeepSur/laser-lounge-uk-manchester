import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AreaPageTemplate } from "@/components/AreaPageTemplate";
import { AREAS } from "@/data/areas";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return AREAS.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = AREAS.find((item) => item.slug === slug);

  if (!area) {
    return {
      title: `Area | ${SITE.name}`,
    };
  }

  return {
    title: `${area.name} | ${SITE.name} — Laser Hair Removal in Denton, Manchester`,
    description: `${area.name}: ${area.cardLine}. ${area.about}`,
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = AREAS.find((item) => item.slug === slug);

  if (!area) {
    notFound();
  }

  return (
    <>
      <Header activePath={`/areas/${area.slug}`} />
      <main>
        <AreaPageTemplate area={area} />
      </main>
      <Footer />
    </>
  );
}
