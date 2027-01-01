import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ShavingCalculatorSection } from "@/components/ShavingCalculatorSection";
import { GemmaStorySection } from "@/components/GemmaStorySection";
import { AreasSection } from "@/components/AreasSection";
import { OpenLateSection } from "@/components/OpenLateSection";
import { MeetBeckieSection } from "@/components/MeetBeckieSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { IsItForYouSection } from "@/components/IsItForYouSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { VisitSection } from "@/components/VisitSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { SiteImage } from "@/components/SiteImage";

export default function HomePage() {
  const beckiePortrait = (
    <SiteImage
      filename="beckie.jpg"
      alt="Beckie, laser technician and founder of Laser Lounge in Denton, Manchester"
      aspectClass="aspect-[4/5]"
      roundedClass="rounded-none"
      objectPosition="object-top"
      sizes="(max-width: 1024px) 100vw, 440px"
    />
  );

  return (
    <>
      <Header activePath="/" />
      <main>
        <Hero />
        <ShavingCalculatorSection />
        <GemmaStorySection />
        <AreasSection />
        <OpenLateSection />
        <MeetBeckieSection portrait={beckiePortrait} />
        <HowItWorksSection />
        <IsItForYouSection />
        <ReviewsSection />
        <FaqSection />
        <VisitSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
