import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mountain, Moon, Sun, Menu, Shield } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "wouter";

export default function Navigation() {
  const { theme, setTheme } = useTheme();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const NavLinks = ({ onItemClick }: { onItemClick?: () => void }) => (
    <>
      <button
        onClick={() => { scrollToSection('bikes'); onItemClick?.(); }}
        className="text-gray-700 dark:text-gray-300 hover:text-[hsl(var(--mountain-blue))] transition-colors"
      >
        Bikes
      </button>
      <button
        onClick={() => { scrollToSection('booking'); onItemClick?.(); }}
        className="text-gray-700 dark:text-gray-300 hover:text-[hsl(var(--mountain-blue))] transition-colors"
      >
        Book Now
      </button>
      <button
        onClick={() => { scrollToSection('about'); onItemClick?.(); }}
        className="text-gray-700 dark:text-gray-300 hover:text-[hsl(var(--mountain-blue))] transition-colors"
      >
        About
      </button>
      <Link href="/admin">
        <button
          onClick={onItemClick}
          className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-[hsl(var(--mountain-blue))] transition-colors"
        >
          <Shield className="h-4 w-4" />
          <span>Admin</span>
        </button>
      </Link>
    </>
  );

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Mountain className="h-8 w-8 text-[hsl(var(--mountain-blue))]" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">Mountain Rides</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="glass-effect hover:scale-110 transition-transform"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden glass-effect">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col space-y-4 mt-8">
                <NavLinks onItemClick={() => {}} />
                <Button
                  variant="ghost"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="justify-start"
                >
                  {theme === 'dark' ? <Sun className="h-5 w-5 mr-2" /> : <Moon className="h-5 w-5 mr-2" />}
                  Toggle Theme
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
