import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Particles */}
      <div className="particles absolute inset-0 z-0"></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 z-10">
        <div className="floating-element absolute top-20 left-10 w-20 h-20 glass-premium rounded-full animate-pulse-gentle"></div>
        <div className="floating-element absolute top-40 right-20 w-16 h-16 glass-premium rounded-full animate-glow" style={{ animationDelay: '-2s' }}></div>
        <div className="floating-element absolute bottom-32 left-1/4 w-24 h-24 glass-premium rounded-full animate-pulse-gentle" style={{ animationDelay: '-4s' }}></div>
        <div className="floating-element absolute top-1/3 right-1/4 w-12 h-12 glass-premium rounded-full animate-glow" style={{ animationDelay: '-6s' }}></div>
        <div className="floating-element absolute bottom-40 right-10 w-18 h-18 glass-premium rounded-full animate-pulse-gentle" style={{ animationDelay: '-8s' }}></div>
      </div>
      
      <div className="text-center z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-8 animate-slide-up leading-tight">
            Adventure Awaits in 
            <span className="text-gradient block bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent animate-shimmer">Sikkim's Mountains</span>
          </h1>
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-green-600/20 rounded-3xl blur-3xl -z-10 animate-pulse-gentle"></div>
        </div>
        
        <p className="text-xl md:text-2xl text-gray-100 mb-12 animate-fade-in leading-relaxed max-w-3xl mx-auto" style={{ animationDelay: '0.3s' }}>
          Premium motorcycle rentals for your Himalayan adventure. Discover breathtaking landscapes, ancient monasteries, and mountain passes with our expertly maintained bikes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <Button
            onClick={() => scrollToSection('bikes')}
            size="lg"
            className="group relative px-10 py-5 bg-gradient-to-r from-[hsl(var(--mountain-blue))] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-lg transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden rounded-2xl"
          >
            <span className="relative z-10 flex items-center">
              <i className="fas fa-motorcycle mr-3 text-xl"></i>
              Explore Our Fleet
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </Button>
          
          <Button
            onClick={() => scrollToSection('booking')}
            variant="outline"
            size="lg"
            className="group relative px-10 py-5 glass-premium text-white border-white/30 hover:border-white/50 font-bold text-lg transition-all duration-500 transform hover:scale-110 hover:shadow-2xl rounded-2xl overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              <i className="fas fa-calendar-alt mr-3 text-xl"></i>
              Start Your Journey
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </Button>
        </div>
        
        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-8 mt-16 animate-fade-in" style={{ animationDelay: '0.9s' }}>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-300 text-sm md:text-base">Happy Riders</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">50+</div>
            <div className="text-gray-300 text-sm md:text-base">Premium Bikes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">5★</div>
            <div className="text-gray-300 text-sm md:text-base">Customer Rating</div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white text-2xl" />
      </div>
    </section>
  );
}
