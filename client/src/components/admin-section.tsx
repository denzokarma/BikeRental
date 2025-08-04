import { useState } from "react";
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
import { useToast } from "@/hooks/use-toast";
import { useAdminStatus, useAdminLogin, useAdminLogout } from "@/hooks/use-admin";
import { useBikes, useCreateBike, useUpdateBike, useDeleteBike } from "@/hooks/use-bikes";
import { Edit, Trash2, Plus, LogOut } from "lucide-react";
import { insertBikeSchema } from "@shared/schema";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type BikeFormData = z.infer<typeof insertBikeSchema>;

export default function AdminSection() {
  const { data: adminStatus } = useAdminStatus();
  const { mutate: login } = useAdminLogin();
  const { mutate: logout } = useAdminLogout();
  const { data: bikes } = useBikes();
  const { mutate: createBike } = useCreateBike();
  const { mutate: updateBike } = useUpdateBike();
  const { mutate: deleteBike } = useDeleteBike();
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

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

  if (!adminStatus?.isAdmin) {
    return (
      <section id="admin" className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-center">Admin Login</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter username" {...field} />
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
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="Enter password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Login
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="admin" className="py-20 bg-gray-100 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Admin Dashboard</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Manage your bike inventory and bookings</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add New Bike */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Add New Bike
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                <DialogTrigger asChild>
                  <Button className="w-full">Add Bike</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Bike</DialogTitle>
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
                              <Input placeholder="e.g., Royal Enfield Himalayan" {...field} />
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
                              <Input placeholder="https://..." {...field} />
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
                              <Textarea placeholder="e.g., 411cc • Adventure • ABS • Electric Start" {...field} />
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
                              <Input type="number" placeholder="1200" {...field} />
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
                      <Button type="submit" className="w-full">
                        Add Bike
                      </Button>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Bike Management */}
          <Card className="lg:col-span-2 glass-effect">
            <CardHeader>
              <CardTitle>Manage Bikes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {bikes?.map((bike) => (
                  <div key={bike.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-700 rounded-xl">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">{bike.model}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">₹{bike.pricePerDay}/day</p>
                      <p className="text-xs text-gray-500">{bike.specs}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setIsEditing(bike.id)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={bike.available ? "default" : "secondary"}
                        onClick={() => toggleAvailability(bike.id, bike.available)}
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

        {/* Edit Dialog */}
        {isEditing && (
          <Dialog open={!!isEditing} onOpenChange={() => setIsEditing(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Bike</DialogTitle>
              </DialogHeader>
              <EditBikeForm
                bike={bikes?.find(b => b.id === isEditing)}
                onSave={(data) => handleUpdateBike(isEditing, data)}
                onCancel={() => setIsEditing(null)}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>
    </section>
  );
}

function EditBikeForm({ bike, onSave, onCancel }: {
  bike: any;
  onSave: (data: Partial<BikeFormData>) => void;
  onCancel: () => void;
}) {
  const form = useForm<BikeFormData>({
    resolver: zodResolver(insertBikeSchema),
    defaultValues: {
      model: bike?.model || "",
      imageUrl: bike?.imageUrl || "",
      specs: bike?.specs || "",
      pricePerDay: bike?.pricePerDay || "0",
      available: bike?.available || true,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
        <FormField
          control={form.control}
          name="model"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bike Model</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image URL</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="specs"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Specifications</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="pricePerDay"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price per day (₹)</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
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
        <div className="flex space-x-2">
          <Button type="submit" className="flex-1">Save Changes</Button>
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1">Cancel</Button>
        </div>
      </form>
    </Form>
  );
}
