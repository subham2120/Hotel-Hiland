
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import FeaturedRooms from "@/components/sections/FeaturedRooms";
import HighlightsSection from "@/components/sections/HighlightsSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import GalleryPreview from "@/components/sections/GalleryPreview";
import BookingCTA from "@/components/sections/BookingCTA";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FaqSection from "@/components/sections/FaqSection";
import PoliciesSection from "@/components/sections/PoliciesSection";
import LocationSection from "@/components/sections/LocationSection";


export default function Home() {
  return (
    <main className="flex-1">

      <HeroSection />
      <AboutSection/>
      <HighlightsSection/>
      <FeaturedRooms />
      <WhyChooseUs />
      <GalleryPreview />
      <LocationSection/>
      <ReviewsSection/>
      <FaqSection/>
      <PoliciesSection />
      <BookingCTA/>
      
    </main>
  );
}
