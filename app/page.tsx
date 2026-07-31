import { cookies } from "next/headers";
import Hero from "@/components/Hero";
import HazardMarquee from "@/components/HazardMarquee";
import FeaturedMenu from "@/components/FeaturedMenu";
import StorySection from "@/components/StorySection";
import ReviewsSection from "@/components/ReviewsSection";
import Atmosphere from "@/components/Atmosphere";
import ReservationCTA from "@/components/ReservationCTA";
import { getLanguage } from "@/lib/i18n";

export default async function HomePage() {
  const lang = getLanguage(await cookies());

  return (
    <>
      <Hero lang={lang} />
      <HazardMarquee lang={lang} />
      <FeaturedMenu lang={lang} />
      <StorySection lang={lang} />
      <ReviewsSection lang={lang} />
      <Atmosphere lang={lang} />
      <ReservationCTA lang={lang} />
    </>
  );
}
