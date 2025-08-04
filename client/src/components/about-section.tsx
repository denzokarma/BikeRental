import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Wrench, MapPin, Award, Phone, Navigation } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Complete coverage",
      color: "bg-[hsl(var(--mountain-blue))]"
    },
    {
      icon: Wrench,
      title: "24/7 Support",
      description: "Roadside assistance",
      color: "bg-[hsl(var(--deep-forest))]"
    },
    {
      icon: Navigation,
      title: "Route Guidance",
      description: "Local expertise",
      color: "bg-[hsl(var(--sunset-orange))]"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Well-maintained bikes",
      color: "bg-[hsl(var(--golden-yellow))]"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[hsl(var(--cloud-white))] to-gray-50 dark:from-[hsl(var(--deep-night))] dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Discover Sikkim's <span className="text-gradient">Hidden Gems</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Mountain Rides has been Gangtok's premier bike rental service for over 5 years. We're passionate about helping adventurers explore the breathtaking beauty of Sikkim's mountains, valleys, and monasteries.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex items-center justify-center bg-[hsl(var(--mountain-blue))] hover:bg-blue-600 text-white">
                <Phone className="h-4 w-4 mr-2" />
                +91 98765 43210
              </Button>
              <Button variant="outline" className="flex items-center justify-center glass-effect">
                <MapPin className="h-4 w-4 mr-2" />
                MG Marg, Gangtok
              </Button>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Mountain road in Sikkim" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <Card className="absolute -bottom-6 -right-6 glass-effect p-6 max-w-xs">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex text-[hsl(var(--golden-yellow))]">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-sm"></i>
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">5.0</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">"Amazing experience! The bike was perfect for mountain roads."</p>
              <p className="text-xs text-gray-500 mt-1">- Rahul K.</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
