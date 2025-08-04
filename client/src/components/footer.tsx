import { Mountain, Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[hsl(var(--deep-night))] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="h-8 w-8 text-[hsl(var(--mountain-blue))]" />
              <span className="text-xl font-bold">Mountain Rides</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Your trusted partner for motorcycle adventures in Sikkim. Explore the Himalayas with confidence and style.
            </p>
            <div className="flex space-x-4">
              <Button
                size="icon"
                className="bg-[hsl(var(--mountain-blue))] hover:bg-blue-600 hover:scale-110 transition-transform"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                className="bg-[hsl(var(--mountain-blue))] hover:bg-blue-600 hover:scale-110 transition-transform"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                className="bg-[hsl(var(--mountain-blue))] hover:bg-blue-600 hover:scale-110 transition-transform"
              >
                <i className="fab fa-whatsapp text-lg"></i>
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('bikes')}
                  className="hover:text-white transition-colors"
                >
                  Our Bikes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('booking')}
                  className="hover:text-white transition-colors"
                >
                  Book Now
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[hsl(var(--mountain-blue))]" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[hsl(var(--mountain-blue))]" />
                <span>info@mountainrides.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[hsl(var(--mountain-blue))]" />
                <span>MG Marg, Gangtok, Sikkim</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Mountain Rides. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
