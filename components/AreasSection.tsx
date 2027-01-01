import type { ReactNode } from "react";
import { AREAS } from "@/data/areas";
import { SiteImage } from "@/components/SiteImage";
import { AreasSectionClient } from "@/components/AreasSectionClient";

export function AreasSection() {
  const areaImages: Record<string, ReactNode> = {};

  for (const area of AREAS) {
    areaImages[area.slug] = (
      <SiteImage
        filename={`${area.slug}.jpg`}
        fallbackFilename="clinic-room.jpg"
        alt={`${area.name} laser hair removal at Laser Lounge in Denton, Manchester`}
        aspectClass="aspect-[4/5]"
        roundedClass="rounded-none"
        sizes="(min-width: 1024px) 420px, 1px"
      />
    );
  }

  return <AreasSectionClient areaImages={areaImages} />;
}
