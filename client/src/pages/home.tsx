import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import BikeShowcase from "@/components/bike-showcase";
import BookingForm from "@/components/booking-form";
import AboutSection from "@/components/about-section";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <BikeShowcase />
      <BookingForm />
      <AboutSection />
      <Footer />
      
      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-[hsl(var(--mountain-blue))] hover:bg-blue-600 text-white shadow-lg transition-all duration-300 transform ${
          showScrollTop ? 'scale-100' : 'scale-0'
        } hover:scale-110`}
        size="icon"
      >
        <ChevronUp className="h-6 w-6" />
      </Button>
    </div>
  );
}
