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
import SeeYouThereSection from "@/components/wedding/SeeYouThereSection";
import Footer from "@/components/wedding/Footer";
import EnvelopeIntro from "@/components/wedding/EnvelopeIntro";
import ButterfliesAndFairies from "@/components/wedding/ButterfliesAndFairies";
import MusicPlayer from "@/components/wedding/MusicPlayer";
import PrenupGalleryModal from "@/components/wedding/PrenupGalleryModal";

const Index = () => {
  const [opened, setOpened] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background relative">
      <ButterfliesAndFairies />
      <MusicPlayer autoPlayTrigger={opened} />
      {!opened && <EnvelopeIntro onOpen={() => setOpened(true)} />}
      <HeroSection />
      <WeddingDetails />
      <VenueSection />
      <AttireGuide />
      <TimelineSection onOpenGallery={setGalleryIndex} />
      <EntourageSection onOpenGallery={setGalleryIndex} />
      <GiftGuide onOpenGallery={setGalleryIndex} />
      <LocationGuide />
      <FAQSection />
      <RsvpSection />
      <SeeYouThereSection onOpenGallery={setGalleryIndex} />
      <Footer />
      <PrenupGalleryModal
        openIndex={galleryIndex}
        onChangeIndex={setGalleryIndex}
      />
    </main>
  );
};

export default Index;
