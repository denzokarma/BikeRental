import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { useBikes } from "@/hooks/use-bikes";
import { Skeleton } from "@/components/ui/skeleton";

export default function BikeShowcase() {
  const { data: bikes, isLoading } = useBikes();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredBikes = bikes?.filter(bike => {
    const matchesSearch = bike.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || 
      (categoryFilter === "adventure" && bike.specs.toLowerCase().includes("adventure")) ||
      (categoryFilter === "cruiser" && bike.specs.toLowerCase().includes("cruiser")) ||
      (categoryFilter === "sports" && bike.specs.toLowerCase().includes("sports"));
    return matchesSearch && matchesCategory;
  });

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="bikes" className="py-24 bg-gradient-to-br from-[hsl(var(--cloud-white))] via-gray-50 to-blue-50 dark:from-[hsl(var(--deep-night))] dark:via-gray-900 dark:to-blue-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-green-500/10 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold border border-blue-200/20">
              ✨ Premium Collection
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Our Elite <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">Motorcycle Fleet</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Discover our meticulously maintained collection of premium motorcycles, each carefully selected and serviced for the ultimate Himalayan adventure experience.
          </p>
        </div>

        {/* Enhanced Search and Filter */}
        <div className="flex flex-col md:flex-row gap-6 mb-16 justify-center">
          <div className="relative group">
            <Input
              type="text"
              placeholder="Search your perfect ride..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-4 w-full md:w-96 glass-premium text-lg rounded-2xl border-0 focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 h-6 w-6 group-focus-within:text-blue-500 transition-colors" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-green-500/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-64 glass-premium py-4 rounded-2xl border-0 text-lg focus:ring-2 focus:ring-blue-500/50">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-0 glass-premium">
              <SelectItem value="all" className="rounded-lg">🏍️ All Categories</SelectItem>
              <SelectItem value="adventure" className="rounded-lg">⛰️ Adventure Bikes</SelectItem>
              <SelectItem value="cruiser" className="rounded-lg">🛣️ Cruisers</SelectItem>
              <SelectItem value="sports" className="rounded-lg">🏁 Sports Bikes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bikes Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="glass-effect">
                <Skeleton className="w-full h-56" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-16" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredBikes && filteredBikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBikes.map((bike, index) => (
              <Card key={bike.id} className="bike-card glass-premium rounded-3xl overflow-hidden group relative">
                {/* Image Container with Overlay */}
                <div className="relative overflow-hidden">
                  <img 
                    src={bike.imageUrl} 
                    alt={bike.model} 
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge 
                      variant={bike.available ? "default" : "secondary"}
                      className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-md ${
                        bike.available 
                          ? "bg-green-500/90 text-white border-green-400/50 shadow-lg shadow-green-500/25" 
                          : "bg-red-500/90 text-white border-red-400/50 shadow-lg shadow-red-500/25"
                      }`}
                    >
                      {bike.available ? "✅ Available" : "❌ Rented"}
                    </Badge>
                  </div>
                  
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                </div>
                
                <CardContent className="p-8">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {bike.model}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{bike.specs}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-1">
                        <span className={`text-3xl font-bold transition-colors duration-300 ${
                          bike.available ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'
                        }`}>
                          ₹{bike.pricePerDay}
                        </span>
                        <span className="text-gray-500 text-sm">/day</span>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">Starting from</div>
                    </div>
                    
                    <Button
                      onClick={scrollToBooking}
                      disabled={!bike.available}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform ${
                        bike.available 
                          ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/25 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/40" 
                          : "bg-gray-400 text-white cursor-not-allowed opacity-50"
                      }`}
                    >
                      {bike.available ? "Book This Ride" : "Currently Unavailable"}
                    </Button>
                  </div>
                  
                  {/* Features Pills */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200/20">
                    {bike.specs.split('•').slice(0, 3).map((spec, specIndex) => (
                      <span key={specIndex} className="px-3 py-1 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/30 dark:to-green-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full border border-blue-200/30">
                        {spec.trim()}
                      </span>
                    ))}
                  </div>
                </CardContent>
                
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"></div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="glass-effect rounded-2xl p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No bikes found</h3>
              <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filter criteria.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
