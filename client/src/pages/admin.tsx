import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAdminStatus, useAdminLogin, useAdminLogout } from "@/hooks/use-admin";
import { useBikes, useCreateBike, useUpdateBike, useDeleteBike } from "@/hooks/use-bikes";
import { useContactInfo, useUpdateContactInfo } from "@/hooks/use-contact-info";
import { useStatistics, useUpdateStatistics } from "@/hooks/use-statistics";
import { useReviews, useCreateReview, useUpdateReview, useDeleteReview } from "@/hooks/use-reviews";
import { Edit, Trash2, Plus, LogOut, Shield, Lock, Phone, BarChart3, MessageSquare, Star } from "lucide-react";
import { insertBikeSchema, insertContactInfoSchema, insertStatisticsSchema, insertReviewSchema } from "@shared/schema";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type BikeFormData = z.infer<typeof insertBikeSchema>;
type ContactInfoFormData = z.infer<typeof insertContactInfoSchema>;
type StatisticsFormData = z.infer<typeof insertStatisticsSchema>;
type ReviewFormData = z.infer<typeof insertReviewSchema>;

export default function AdminPage() {
  const { data: adminStatus } = useAdminStatus();
  const { mutate: login } = useAdminLogin();
  const { mutate: logout } = useAdminLogout();
  const { data: bikes } = useBikes();
  const { mutate: createBike } = useCreateBike();
  const { mutate: updateBike } = useUpdateBike();
  const { mutate: deleteBike } = useDeleteBike();
  const { data: contactInfo } = useContactInfo();
  const { mutate: updateContactInfo } = useUpdateContactInfo();
  const { data: statistics } = useStatistics();
  const { mutate: updateStatistics } = useUpdateStatistics();
  const { data: reviews } = useReviews();
  const { mutate: createReview } = useCreateReview();
  const { mutate: updateReview } = useUpdateReview();
  const { mutate: deleteReview } = useDeleteReview();
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingReview, setEditingReview] = useState<number | null>(null);
  const [showAddReviewDialog, setShowAddReviewDialog] = useState(false);

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const bikeForm = useForm<BikeFormData>({
    resolver: zodResolver(insertBikeSchema),
    defaultValues: {
      model: "",
      imageUrl: "",
      specs: "",
      pricePerDay: "0",
      available: true,
    },
  });

  const contactForm = useForm<ContactInfoFormData>({
    resolver: zodResolver(insertContactInfoSchema),
    defaultValues: {
      businessName: "Mountain Rides",
      phoneNumber: "917001018156",
      email: "info@mountainrides.com",
      address: "MG Marg, Gangtok, Sikkim",
      whatsappNumber: "917001018156",
    },
  });

  const statsForm = useForm<StatisticsFormData>({
    resolver: zodResolver(insertStatisticsSchema),
    defaultValues: {
      happyRiders: "500",
      premiumBikes: "50",
      customerRating: "5.0",
      yearsOfService: "5",
    },
  });

  const reviewForm = useForm<ReviewFormData>({
    resolver: zodResolver(insertReviewSchema),
    defaultValues: {
      customerName: "",
      rating: "5.0",
      comment: "",
      featured: false,
    },
  });

  // Update form defaults when data loads
  useEffect(() => {
    if (contactInfo) {
      contactForm.reset({
        businessName: contactInfo.businessName,
        phoneNumber: contactInfo.phoneNumber,
        email: contactInfo.email,
        address: contactInfo.address,
        whatsappNumber: contactInfo.whatsappNumber,
      });
    }
  }, [contactInfo, contactForm]);

  useEffect(() => {
    if (statistics) {
      statsForm.reset({
        happyRiders: statistics.happyRiders,
        premiumBikes: statistics.premiumBikes,
        customerRating: statistics.customerRating,
        yearsOfService: statistics.yearsOfService,
      });
    }
  }, [statistics, statsForm]);

  const handleLogin = (data: LoginFormData) => {
    login(data, {
      onSuccess: () => {
        toast({ title: "Success", description: "Logged in successfully" });
        loginForm.reset();
      },
      onError: (error) => {
        toast({
          title: "Login Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast({ title: "Success", description: "Logged out successfully" });
      },
    });
  };

  if (!adminStatus?.isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--mountain-blue))]/10 via-purple-50/30 to-[hsl(var(--deep-forest))]/10 dark:from-blue-950/30 dark:via-purple-950/30 dark:to-green-950/30 flex items-center justify-center px-4">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse-gentle"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-green-400/20 rounded-full blur-3xl animate-pulse-gentle" style={{ animationDelay: '-2s' }}></div>
        </div>

        <Card className="glass-premium rounded-3xl w-full max-w-md relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-blue-500/5 pointer-events-none"></div>
          
          <CardHeader className="text-center pb-8 relative z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Admin Access
            </CardTitle>
            <p className="text-gray-600 dark:text-gray-400">
              Secure login for bike management
            </p>
          </CardHeader>
          
          <CardContent className="relative z-10">
            <Form {...loginForm}>
              <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-6">
                <FormField
                  control={loginForm.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-semibold">
                        <Lock className="h-4 w-4 text-blue-500" />
                        <span>Username</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter username" 
                          className="glass-premium py-4 rounded-xl text-lg border-0 focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={loginForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-semibold">
                        <Lock className="h-4 w-4 text-purple-500" />
                        <span>Password</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="password" 
                          placeholder="Enter password" 
                          className="glass-premium py-4 rounded-xl text-lg border-0 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg transition-all duration-300 transform hover:scale-105 rounded-xl"
                >
                  Sign In
                </Button>
              </form>
            </Form>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200/30">
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-2">Demo Credentials:</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 text-center">
                Username: <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">admin</span><br />
                Password: <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">admin123</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--cloud-white))] to-gray-100 dark:from-[hsl(var(--deep-night))] dark:to-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              Admin <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">Dashboard</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">Manage your motorcycle inventory and website content</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="glass-premium">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        <Tabs defaultValue="bikes" className="w-full">
          <TabsList className="grid w-full grid-cols-4 glass-premium rounded-2xl p-2">
            <TabsTrigger value="bikes" className="flex items-center space-x-2 rounded-xl">
              <Plus className="h-4 w-4" />
              <span>Bikes</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center space-x-2 rounded-xl">
              <Phone className="h-4 w-4" />
              <span>Contact</span>
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center space-x-2 rounded-xl">
              <BarChart3 className="h-4 w-4" />
              <span>Statistics</span>
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center space-x-2 rounded-xl">
              <MessageSquare className="h-4 w-4" />
              <span>Reviews</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bikes" className="mt-8">
            <BikeManagementTab
              bikes={bikes}
              bikeForm={bikeForm}
              showAddDialog={showAddDialog}
              setShowAddDialog={setShowAddDialog}
              isEditing={isEditing}
              setIsEditing={setIsEditing}
              createBike={createBike}
              updateBike={updateBike}
              deleteBike={deleteBike}
              toast={toast}
            />
          </TabsContent>

          <TabsContent value="contact" className="mt-8">
            <ContactInfoTab 
              contactInfo={contactInfo}
              form={contactForm}
              onSubmit={(data) => {
                updateContactInfo(data, {
                  onSuccess: () => {
                    toast({ title: "Success", description: "Contact info updated successfully" });
                  },
                  onError: (error) => {
                    toast({ title: "Error", description: error.message, variant: "destructive" });
                  },
                });
              }}
            />
          </TabsContent>

          <TabsContent value="stats" className="mt-8">
            <StatisticsTab 
              statistics={statistics}
              form={statsForm}
              onSubmit={(data) => {
                updateStatistics(data, {
                  onSuccess: () => {
                    toast({ title: "Success", description: "Statistics updated successfully" });
                  },
                  onError: (error) => {
                    toast({ title: "Error", description: error.message, variant: "destructive" });
                  },
                });
              }}
            />
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <ReviewsTab 
              reviews={reviews}
              form={reviewForm}
              showAddDialog={showAddReviewDialog}
              setShowAddDialog={setShowAddReviewDialog}
              editingReview={editingReview}
              setEditingReview={setEditingReview}
              onCreateReview={(data) => {
                createReview(data, {
                  onSuccess: () => {
                    toast({ title: "Success", description: "Review added successfully" });
                    reviewForm.reset();
                    setShowAddReviewDialog(false);
                  },
                  onError: (error) => {
                    toast({ title: "Error", description: error.message, variant: "destructive" });
                  },
                });
              }}
              onUpdateReview={(id, data) => {
                updateReview({ id, data }, {
                  onSuccess: () => {
                    toast({ title: "Success", description: "Review updated successfully" });
                    setEditingReview(null);
                  },
                  onError: (error) => {
                    toast({ title: "Error", description: error.message, variant: "destructive" });
                  },
                });
              }}
              onDeleteReview={(id) => {
                if (confirm("Are you sure you want to delete this review?")) {
                  deleteReview(id, {
                    onSuccess: () => {
                      toast({ title: "Success", description: "Review deleted successfully" });
                    },
                    onError: (error) => {
                      toast({ title: "Error", description: error.message, variant: "destructive" });
                    },
                  });
                }
              }}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function BikeManagementTab({ bikes, bikeForm, showAddDialog, setShowAddDialog, isEditing, setIsEditing, createBike, updateBike, deleteBike, toast }: any) {
  const handleAddBike = (data: BikeFormData) => {
    createBike(data, {
      onSuccess: () => {
        toast({ title: "Success", description: "Bike added successfully" });
        bikeForm.reset();
        setShowAddDialog(false);
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const handleUpdateBike = (id: number, data: Partial<BikeFormData>) => {
    updateBike({ id, data }, {
      onSuccess: () => {
        toast({ title: "Success", description: "Bike updated successfully" });
        setIsEditing(null);
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const handleDeleteBike = (id: number) => {
    if (confirm("Are you sure you want to delete this bike?")) {
      deleteBike(id, {
        onSuccess: () => {
          toast({ title: "Success", description: "Bike deleted successfully" });
        },
        onError: (error) => {
          toast({
            title: "Error",
            description: error.message,
            variant: "destructive",
          });
        },
      });
    }
  };

  const toggleAvailability = (id: number, currentAvailability: boolean) => {
    handleUpdateBike(id, { available: !currentAvailability });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Add New Bike */}
      <Card className="glass-premium rounded-3xl">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Plus className="h-5 w-5 mr-2 text-blue-500" />
            Add New Bike
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl py-3">
                Add New Bike
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-premium rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Add New Bike</DialogTitle>
              </DialogHeader>
              <Form {...bikeForm}>
                <form onSubmit={bikeForm.handleSubmit(handleAddBike)} className="space-y-4">
                  <FormField
                    control={bikeForm.control}
                    name="model"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bike Model</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Royal Enfield Himalayan" className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={bikeForm.control}
                    name="imageUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Image URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://..." className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={bikeForm.control}
                    name="specs"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Specifications</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., 411cc • Adventure • ABS • Electric Start" className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={bikeForm.control}
                    name="pricePerDay"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price per day (₹)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="1200" className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={bikeForm.control}
                    name="available"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <FormLabel>Available</FormLabel>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl">
                    Add Bike
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Bike Management */}
      <Card className="lg:col-span-2 glass-premium rounded-3xl">
        <CardHeader>
          <CardTitle className="text-xl">Manage Bikes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {bikes?.map((bike: any) => (
              <div key={bike.id} className="flex items-center justify-between p-6 bg-white/50 dark:bg-gray-700/50 rounded-2xl backdrop-blur-sm">
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg">{bike.model}</h4>
                  <p className="text-gray-600 dark:text-gray-400">₹{bike.pricePerDay}/day</p>
                  <p className="text-sm text-gray-500 mt-1">{bike.specs}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditing(bike.id)}
                    className="glass-premium"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={bike.available ? "default" : "secondary"}
                    onClick={() => toggleAvailability(bike.id, bike.available)}
                    className={bike.available ? "bg-green-500 hover:bg-green-600" : "bg-gray-500 hover:bg-gray-600"}
                  >
                    {bike.available ? "Available" : "Unavailable"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDeleteBike(bike.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ContactInfoTab({ contactInfo, form, onSubmit }: any) {
  return (
    <Card className="glass-premium rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Phone className="h-5 w-5 mr-2 text-blue-500" />
          Contact Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Name</FormLabel>
                    <FormControl>
                      <Input className="glass-premium rounded-xl" {...field} />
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
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="whatsappNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>WhatsApp Number</FormLabel>
                    <FormControl>
                      <Input className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Textarea className="glass-premium rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl py-3">
              Update Contact Information
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function StatisticsTab({ statistics, form, onSubmit }: any) {
  return (
    <Card className="glass-premium rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <BarChart3 className="h-5 w-5 mr-2 text-green-500" />
          Website Statistics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="happyRiders"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Happy Riders</FormLabel>
                    <FormControl>
                      <Input type="number" className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="premiumBikes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Premium Bikes</FormLabel>
                    <FormControl>
                      <Input type="number" className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customerRating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer Rating</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" min="0" max="5" className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="yearsOfService"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Years of Service</FormLabel>
                    <FormControl>
                      <Input type="number" className="glass-premium rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 rounded-xl py-3">
              Update Statistics
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function ReviewsTab({ reviews, form, showAddDialog, setShowAddDialog, editingReview, setEditingReview, onCreateReview, onUpdateReview, onDeleteReview }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Add New Review */}
      <Card className="glass-premium rounded-3xl">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Plus className="h-5 w-5 mr-2 text-purple-500" />
            Add New Review
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl py-3">
                Add Review
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-premium rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Add New Review</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onCreateReview)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Customer Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., John Doe" className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rating (1-5)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" min="1" max="5" className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Review Comment</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Amazing experience! The bike was perfect..." className="glass-premium rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="featured"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <FormLabel>Featured Review</FormLabel>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl">
                    Add Review
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Reviews Management */}
      <Card className="lg:col-span-2 glass-premium rounded-3xl">
        <CardHeader>
          <CardTitle className="text-xl">Manage Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {reviews?.map((review: any) => (
              <div key={review.id} className="flex items-start justify-between p-6 bg-white/50 dark:bg-gray-700/50 rounded-2xl backdrop-blur-sm">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">{review.customerName}</h4>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: Math.floor(parseFloat(review.rating)) }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600 dark:text-gray-400">({review.rating})</span>
                    </div>
                    {review.featured && (
                      <span className="px-2 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-xs rounded-full font-semibold">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{review.comment}</p>
                  <p className="text-xs text-gray-500 mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingReview(review.id)}
                    className="glass-premium"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => onDeleteReview(review.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}