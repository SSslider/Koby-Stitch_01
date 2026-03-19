import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import VisionSection from "@/components/VisionSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#0a0a0a] text-white">
      <Navigation />
      <HeroSection />
      <VisionSection />
      <ServicesSection />
      <GallerySection />
      <BookingSection />
      <Footer />
    </main>
  );
}
