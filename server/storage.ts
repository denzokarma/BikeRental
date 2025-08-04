import { bikes, adminAuth, contactInfo, statistics, reviews, type Bike, type InsertBike, type Admin, type InsertAdmin, type ContactInfo, type InsertContactInfo, type Statistics, type InsertStatistics, type Review, type InsertReview } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Bike operations
  getBikes(): Promise<Bike[]>;
  getBike(id: number): Promise<Bike | undefined>;
  createBike(bike: InsertBike): Promise<Bike>;
  updateBike(id: number, bike: Partial<InsertBike>): Promise<Bike | undefined>;
  deleteBike(id: number): Promise<boolean>;
  
  // Admin operations
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
  
  // Contact info operations
  getContactInfo(): Promise<ContactInfo | undefined>;
  updateContactInfo(contactData: InsertContactInfo): Promise<ContactInfo>;
  
  // Statistics operations
  getStatistics(): Promise<Statistics | undefined>;
  updateStatistics(statsData: InsertStatistics): Promise<Statistics>;
  
  // Reviews operations
  getReviews(): Promise<Review[]>;
  getFeaturedReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: number, review: Partial<InsertReview>): Promise<Review | undefined>;
  deleteReview(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getBikes(): Promise<Bike[]> {
    return await db.select().from(bikes);
  }

  async getBike(id: number): Promise<Bike | undefined> {
    const [bike] = await db.select().from(bikes).where(eq(bikes.id, id));
    return bike;
  }

  async createBike(bikeData: InsertBike): Promise<Bike> {
    const [bike] = await db
      .insert(bikes)
      .values(bikeData)
      .returning();
    return bike;
  }

  async updateBike(id: number, bikeData: Partial<InsertBike>): Promise<Bike | undefined> {
    const [bike] = await db
      .update(bikes)
      .set(bikeData)
      .where(eq(bikes.id, id))
      .returning();
    return bike;
  }

  async deleteBike(id: number): Promise<boolean> {
    const result = await db.delete(bikes).where(eq(bikes.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(adminAuth).where(eq(adminAuth.username, username));
    return admin;
  }

  async createAdmin(adminData: InsertAdmin): Promise<Admin> {
    const [admin] = await db
      .insert(adminAuth)
      .values(adminData)
      .returning();
    return admin;
  }
  
  // Contact info operations
  async getContactInfo(): Promise<ContactInfo | undefined> {
    const [contact] = await db.select().from(contactInfo).limit(1);
    return contact;
  }
  
  async updateContactInfo(contactData: InsertContactInfo): Promise<ContactInfo> {
    // First check if contact info exists
    const existing = await this.getContactInfo();
    if (existing) {
      const [updated] = await db
        .update(contactInfo)
        .set({ ...contactData, updatedAt: new Date() })
        .where(eq(contactInfo.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(contactInfo)
        .values(contactData)
        .returning();
      return created;
    }
  }
  
  // Statistics operations
  async getStatistics(): Promise<Statistics | undefined> {
    const [stats] = await db.select().from(statistics).limit(1);
    return stats;
  }
  
  async updateStatistics(statsData: InsertStatistics): Promise<Statistics> {
    // First check if statistics exist
    const existing = await this.getStatistics();
    if (existing) {
      const [updated] = await db
        .update(statistics)
        .set({ ...statsData, updatedAt: new Date() })
        .where(eq(statistics.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(statistics)
        .values(statsData)
        .returning();
      return created;
    }
  }
  
  // Reviews operations
  async getReviews(): Promise<Review[]> {
    return await db.select().from(reviews).orderBy(desc(reviews.createdAt));
  }
  
  async getFeaturedReviews(): Promise<Review[]> {
    return await db.select().from(reviews)
      .where(eq(reviews.featured, true))
      .orderBy(desc(reviews.createdAt));
  }
  
  async createReview(reviewData: InsertReview): Promise<Review> {
    const [review] = await db
      .insert(reviews)
      .values(reviewData)
      .returning();
    return review;
  }
  
  async updateReview(id: number, reviewData: Partial<InsertReview>): Promise<Review | undefined> {
    const [review] = await db
      .update(reviews)
      .set(reviewData)
      .where(eq(reviews.id, id))
      .returning();
    return review;
  }
  
  async deleteReview(id: number): Promise<boolean> {
    const result = await db.delete(reviews).where(eq(reviews.id, id));
    return (result.rowCount ?? 0) > 0;
  }
}

export const storage = new DatabaseStorage();
