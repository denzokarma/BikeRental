import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useBikes } from "@/hooks/use-bikes";
import { openWhatsApp } from "@/lib/whatsapp";
import { User, Phone, Bike, Calendar, CalendarCheck, MessageSquare } from "lucide-react";

const bookingSchema = z.object({
  userName: z.string().min(2, "Name must be at least 2 characters"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  selectedBike: z.string().min(1, "Please select a bike"),
  startDate: z.string().min(1, "Please select start date"),
  endDate: z.string().min(1, "Please select end date"),
  additionalRequirements: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookingForm() {
  const { data: bikes } = useBikes();
  const { toast } = useToast();
  const [bookingSummary, setBookingSummary] = useState({
    bikeName: "",
    duration: 0,
    dailyRate: 0,
    totalAmount: 0,
  });

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      userName: "",
      phoneNumber: "",
      selectedBike: "",
      startDate: "",
      endDate: "",
      additionalRequirements: "",
    },
  });

  const availableBikes = bikes?.filter(bike => bike.available) || [];

  // Calculate booking summary when form values change
  useEffect(() => {
    const selectedBikeId = form.watch("selectedBike");
    const startDate = form.watch("startDate");
    const endDate = form.watch("endDate");

    if (selectedBikeId && startDate && endDate) {
      const bike = bikes?.find(b => b.id.toString() === selectedBikeId);
      if (bike) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        
        if (duration > 0) {
          const dailyRate = parseFloat(bike.pricePerDay);
          setBookingSummary({
            bikeName: bike.model,
            duration,
            dailyRate,
            totalAmount: duration * dailyRate,
          });
        }
      }
    }
  }, [form.watch("selectedBike"), form.watch("startDate"), form.watch("endDate"), bikes]);

  const onSubmit = (data: BookingFormData) => {
    const selectedBike = bikes?.find(b => b.id.toString() === data.selectedBike);
    if (!selectedBike) {
      toast({
        title: "Error",
        description: "Selected bike not found",
        variant: "destructive",
      });
      return;
    }

    // Validate date range
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      toast({
        title: "Invalid Date",
        description: "Start date cannot be in the past",
        variant: "destructive",
      });
      return;
    }

    if (end <= start) {
      toast({
        title: "Invalid Date Range",
        description: "End date must be after start date",
        variant: "destructive",
      });
      return;
    }

    // Open WhatsApp with booking details
    openWhatsApp({
      userName: data.userName,
      phoneNumber: data.phoneNumber,
      bikeName: selectedBike.model,
      startDate: data.startDate,
      endDate: data.endDate,
      additionalRequirements: data.additionalRequirements,
    });

    toast({
      title: "Booking Request Sent!",
      description: "Your booking request has been sent via WhatsApp. We'll get back to you soon!",
    });
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-br from-[hsl(var(--mountain-blue))]/10 via-purple-50/30 to-[hsl(var(--deep-forest))]/10 dark:from-blue-950/30 dark:via-purple-950/30 dark:to-green-950/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse-gentle"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-green-400/20 rounded-full blur-3xl animate-pulse-gentle" style={{ animationDelay: '-2s' }}></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-green-500/10 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold border border-blue-200/20">
              🚀 Quick Booking
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Start Your <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">Epic Journey</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Ready to conquer the Himalayas? Fill out our streamlined booking form and get ready for the adventure of a lifetime.
          </p>
        </div>

        <Card className="glass-premium rounded-3xl relative overflow-hidden">
          {/* Card Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-blue-500/5 pointer-events-none"></div>
          <CardContent className="p-10 md:p-16 relative z-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="userName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-semibold">
                          <User className="h-5 w-5 text-blue-500" />
                          <span>Full Name</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your full name" 
                            className="glass-premium py-4 rounded-xl text-lg border-0 focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-semibold">
                          <Phone className="h-5 w-5 text-green-500" />
                          <span>Phone Number</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="+91 XXXXX XXXXX" 
                            className="glass-premium py-4 rounded-xl text-lg border-0 focus:ring-2 focus:ring-green-500/50 transition-all duration-300"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="selectedBike"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-semibold">
                        <Bike className="h-5 w-5 text-purple-500" />
                        <span>Choose Your Perfect Ride</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="glass-premium py-4 rounded-xl text-lg border-0 focus:ring-2 focus:ring-purple-500/50">
                            <SelectValue placeholder="Select your adventure companion" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {availableBikes.map((bike) => (
                            <SelectItem key={bike.id} value={bike.id.toString()}>
                              {bike.model} - ₹{bike.pricePerDay}/day
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Start Date</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            className="glass-effect"
                            min={new Date().toISOString().split('T')[0]}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="endDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2">
                          <CalendarCheck className="h-4 w-4" />
                          <span>End Date</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            className="glass-effect"
                            min={form.watch("startDate") || new Date().toISOString().split('T')[0]}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="additionalRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>Additional Requirements (Optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any special requirements or requests..."
                          className="glass-effect"
                          rows={4}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Booking Summary */}
                {bookingSummary.bikeName && (
                  <div className="bg-gradient-to-r from-[hsl(var(--mountain-blue))]/10 to-[hsl(var(--deep-forest))]/10 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Booking Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Selected Bike:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{bookingSummary.bikeName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{bookingSummary.duration} days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Daily Rate:</span>
                        <span className="font-medium text-gray-900 dark:text-white">₹{bookingSummary.dailyRate}</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-gray-900 dark:text-white">Total Amount:</span>
                        <span className="text-[hsl(var(--mountain-blue))]">₹{bookingSummary.totalAmount}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="group relative w-full py-6 bg-gradient-to-r from-[hsl(var(--mountain-blue))] via-purple-600 to-[hsl(var(--deep-forest))] hover:from-blue-700 hover:via-purple-700 hover:to-green-700 text-white font-bold text-xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl rounded-2xl overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <i className="fab fa-whatsapp mr-3 text-2xl"></i>
                    Book Your Adventure Now
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
