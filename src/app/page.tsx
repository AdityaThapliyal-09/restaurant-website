import Hero from "@/components/home/hero";
import SignatureDishes from "@/components/home/signature-dishes";
import ChefSection from "@/components/home/chef-section";
import AwardsSection from "@/components/home/awards-section";
import PhilosophySection from "@/components/home/philosophy-section";
import Testimonials from "@/components/home/testimonials";
import WineSection from "@/components/home/wine-section";
import PrivateEventsPreview from "@/components/home/private-events-preview";
import ReservationCTA from "@/components/home/reservation-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureDishes />
      <ChefSection />
      <AwardsSection />
      <PhilosophySection />
      <Testimonials />
      <WineSection />
      <PrivateEventsPreview />
      <ReservationCTA />
    </>
  );
}
