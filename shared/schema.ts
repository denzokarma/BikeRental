import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, boolean, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bikes = pgTable("bikes", {
  id: serial("id").primaryKey(),
  model: text("model").notNull(),
  imageUrl: text("image_url").notNull(),
  specs: text("specs").notNull(),
  pricePerDay: decimal("price_per_day", { precision: 10, scale: 2 }).notNull(),
  available: boolean("available").notNull().default(true),
});

export const insertBikeSchema = createInsertSchema(bikes).omit({
  id: true,
});

export type InsertBike = z.infer<typeof insertBikeSchema>;
export type Bike = typeof bikes.$inferSelect;

// Admin auth schema (simple password-based)
export const adminAuth = pgTable("admin_auth", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  password: text("password").notNull(),
});

export const insertAdminSchema = createInsertSchema(adminAuth).omit({
  id: true,
});

export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type Admin = typeof adminAuth.$inferSelect;

// Contact information schema
export const contactInfo = pgTable("contact_info", {
  id: serial("id").primaryKey(),
  businessName: text("business_name").notNull().default("Mountain Rides"),
  phoneNumber: text("phone_number").notNull().default("917001018156"),
  email: text("email").notNull().default("info@mountainrides.com"),
  address: text("address").notNull().default("MG Marg, Gangtok, Sikkim"),
  whatsappNumber: text("whatsapp_number").notNull().default("917001018156"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertContactInfoSchema = createInsertSchema(contactInfo).omit({
  id: true,
  updatedAt: true,
});

export type InsertContactInfo = z.infer<typeof insertContactInfoSchema>;
export type ContactInfo = typeof contactInfo.$inferSelect;

// Statistics schema
export const statistics = pgTable("statistics", {
  id: serial("id").primaryKey(),
  happyRiders: decimal("happy_riders", { precision: 10, scale: 0 }).notNull().default("500"),
  premiumBikes: decimal("premium_bikes", { precision: 10, scale: 0 }).notNull().default("50"),
  customerRating: decimal("customer_rating", { precision: 3, scale: 1 }).notNull().default("5.0"),
  yearsOfService: decimal("years_of_service", { precision: 10, scale: 0 }).notNull().default("5"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertStatisticsSchema = createInsertSchema(statistics).omit({
  id: true,
  updatedAt: true,
});

export type InsertStatistics = z.infer<typeof insertStatisticsSchema>;
export type Statistics = typeof statistics.$inferSelect;

// Reviews schema
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  comment: text("comment").notNull(),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
});

export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;
