import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBikeSchema, insertAdminSchema, insertContactInfoSchema, insertStatisticsSchema, insertReviewSchema } from "@shared/schema";
import { z } from "zod";
import session from "express-session";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware for admin auth
  app.use(session({
    secret: process.env.SESSION_SECRET || 'mountain-rides-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { 
      secure: false, // Set to true in production with HTTPS
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  // Middleware to check admin authentication
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.session?.isAdmin) {
      next();
    } else {
      res.status(401).json({ message: "Unauthorized" });
    }
  };

  // Get all bikes
  app.get("/api/bikes", async (req, res) => {
    try {
      const bikes = await storage.getBikes();
      res.json(bikes);
    } catch (error) {
      console.error("Error fetching bikes:", error);
      res.status(500).json({ message: "Failed to fetch bikes" });
    }
  });

  // Get single bike
  app.get("/api/bikes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const bike = await storage.getBike(id);
      if (!bike) {
        return res.status(404).json({ message: "Bike not found" });
      }
      res.json(bike);
    } catch (error) {
      console.error("Error fetching bike:", error);
      res.status(500).json({ message: "Failed to fetch bike" });
    }
  });

  // Create new bike (admin only)
  app.post("/api/bikes", requireAuth, async (req, res) => {
    try {
      const bikeData = insertBikeSchema.parse(req.body);
      const bike = await storage.createBike(bikeData);
      res.status(201).json(bike);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid bike data", errors: error.errors });
      }
      console.error("Error creating bike:", error);
      res.status(500).json({ message: "Failed to create bike" });
    }
  });

  // Update bike (admin only)
  app.put("/api/bikes/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const bikeData = insertBikeSchema.partial().parse(req.body);
      const bike = await storage.updateBike(id, bikeData);
      if (!bike) {
        return res.status(404).json({ message: "Bike not found" });
      }
      res.json(bike);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid bike data", errors: error.errors });
      }
      console.error("Error updating bike:", error);
      res.status(500).json({ message: "Failed to update bike" });
    }
  });

  // Delete bike (admin only)
  app.delete("/api/bikes/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteBike(id);
      if (!success) {
        return res.status(404).json({ message: "Bike not found" });
      }
      res.json({ message: "Bike deleted successfully" });
    } catch (error) {
      console.error("Error deleting bike:", error);
      res.status(500).json({ message: "Failed to delete bike" });
    }
  });

  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const admin = await storage.getAdminByUsername(username);
      if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, admin.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.isAdmin = true;
      req.session.adminId = admin.id;
      res.json({ message: "Login successful" });
    } catch (error) {
      console.error("Error during admin login:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Admin logout
  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logout successful" });
    });
  });

  // Check admin status
  app.get("/api/admin/status", (req, res) => {
    res.json({ isAdmin: !!req.session?.isAdmin });
  });

  // Create admin (development only - remove in production)
  app.post("/api/admin/create", async (req, res) => {
    try {
      const { username, password } = insertAdminSchema.parse(req.body);
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const admin = await storage.createAdmin({
        username,
        password: hashedPassword
      });
      
      res.status(201).json({ message: "Admin created successfully", id: admin.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid admin data", errors: error.errors });
      }
      console.error("Error creating admin:", error);
      res.status(500).json({ message: "Failed to create admin" });
    }
  });

  // Contact Info Routes
  app.get("/api/contact-info", async (req, res) => {
    try {
      const contactInfo = await storage.getContactInfo();
      res.json(contactInfo);
    } catch (error) {
      console.error("Error fetching contact info:", error);
      res.status(500).json({ message: "Failed to fetch contact info" });
    }
  });

  app.put("/api/contact-info", requireAuth, async (req, res) => {
    try {
      const contactData = insertContactInfoSchema.parse(req.body);
      const contactInfo = await storage.updateContactInfo(contactData);
      res.json(contactInfo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid contact data", errors: error.errors });
      }
      console.error("Error updating contact info:", error);
      res.status(500).json({ message: "Failed to update contact info" });
    }
  });

  // Statistics Routes
  app.get("/api/statistics", async (req, res) => {
    try {
      const statistics = await storage.getStatistics();
      res.json(statistics);
    } catch (error) {
      console.error("Error fetching statistics:", error);
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });

  app.put("/api/statistics", requireAuth, async (req, res) => {
    try {
      const statsData = insertStatisticsSchema.parse(req.body);
      const statistics = await storage.updateStatistics(statsData);
      res.json(statistics);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid statistics data", errors: error.errors });
      }
      console.error("Error updating statistics:", error);
      res.status(500).json({ message: "Failed to update statistics" });
    }
  });

  // Reviews Routes
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get("/api/reviews/featured", async (req, res) => {
    try {
      const reviews = await storage.getFeaturedReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching featured reviews:", error);
      res.status(500).json({ message: "Failed to fetch featured reviews" });
    }
  });

  app.post("/api/reviews", requireAuth, async (req, res) => {
    try {
      const reviewData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid review data", errors: error.errors });
      }
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  app.put("/api/reviews/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const reviewData = insertReviewSchema.partial().parse(req.body);
      const review = await storage.updateReview(id, reviewData);
      if (!review) {
        return res.status(404).json({ message: "Review not found" });
      }
      res.json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid review data", errors: error.errors });
      }
      console.error("Error updating review:", error);
      res.status(500).json({ message: "Failed to update review" });
    }
  });

  app.delete("/api/reviews/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteReview(id);
      if (!success) {
        return res.status(404).json({ message: "Review not found" });
      }
      res.json({ message: "Review deleted successfully" });
    } catch (error) {
      console.error("Error deleting review:", error);
      res.status(500).json({ message: "Failed to delete review" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
