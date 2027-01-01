import { SiteImage } from "@/components/SiteImage";
import { HeroClient } from "@/components/HeroClient";

export function Hero() {
  const imageSlot = (
    <SiteImage
      filename="hero.jpg"
      alt="Calm home laser hair removal clinic room at Laser Lounge in Denton, Manchester"
      aspectClass="aspect-[4/5]"
      roundedClass="rounded-none"
      sizes="(max-width: 1024px) 100vw, 460px"
      priority
      className="lg:max-h-[600px]"
    />
  );

  return <HeroClient imageSlot={imageSlot} />;
}
