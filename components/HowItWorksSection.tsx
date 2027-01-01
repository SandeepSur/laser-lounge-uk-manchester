import { SiteImage } from "@/components/SiteImage";
import { HowItWorksClient } from "@/components/HowItWorksClient";

export function HowItWorksSection() {
  const imageSlot = (
    <SiteImage
      filename="treatment.jpg"
      fallbackFilename="clinic-room.jpg"
      alt="Laser hair removal session at Laser Lounge in Denton, Manchester"
      aspectClass="aspect-[3/2]"
      roundedClass="rounded-none"
      sizes="(max-width: 1024px) 100vw, 480px"
    />
  );

  return <HowItWorksClient imageSlot={imageSlot} />;
}
