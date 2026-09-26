import { useState } from "react";
import HeroSection from "@/components/wedding/HeroSection";
import WeddingDetails from "@/components/wedding/WeddingDetails";
import VenueSection from "@/components/wedding/VenueSection";
import AttireGuide from "@/components/wedding/AttireGuide";
import TimelineSection from "@/components/wedding/TimelineSection";
import EntourageSection from "@/components/wedding/EntourageSection";
import GiftGuide from "@/components/wedding/GiftGuide";
import LocationGuide from "@/components/wedding/LocationGuide";
import FAQSection from "@/components/wedding/FAQSection";
import RsvpSection from "@/components/wedding/RsvpSection";
import Footer from "@/components/wedding/Footer";
import EnvelopeIntro from "@/components/wedding/EnvelopeIntro";
import ButterfliesAndFairies from "@/components/wedding/ButterfliesAndFairies";
import MusicPlayer from "@/components/wedding/MusicPlayer";

const Index = () => {
  const [opened, setOpened] = useState(false);

  return (
    <main className="min-h-screen bg-background relative">
      <ButterfliesAndFairies />
      <MusicPlayer autoPlayTrigger={opened} />
      {!opened && <EnvelopeIntro onOpen={() => setOpened(true)} />}
      <HeroSection />
      <WeddingDetails />
      <VenueSection />
      <AttireGuide />
      <TimelineSection />
      <EntourageSection />
      <GiftGuide />
      <LocationGuide />
      <FAQSection />
      <RsvpSection />
      <Footer />
    </main>
  );
};

export default Index;
