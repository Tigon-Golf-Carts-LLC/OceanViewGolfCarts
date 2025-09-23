import { z } from "zod";
import { pgTable, text, integer, boolean, jsonb, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

// Database Tables
export const vehiclesTable = pgTable('vehicles', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  brand: text('brand').notNull(),
  category: text('category').notNull(),
  price: integer('price').notNull(),
  description: text('description').notNull(),
  images: jsonb('images').$type<string[]>().notNull().default([]),
  specifications: jsonb('specifications').$type<{
    topSpeed: string;
    range: string;
    seatingCapacity: number;
    batteryType: string;
    chargingTime: string;
    payload: string;
  }>().notNull(),
  features: jsonb('features').$type<string[]>().notNull().default([]),
  inStock: boolean('in_stock').notNull().default(true),
  isNew: boolean('is_new').notNull().default(true),
});

export const contactFormsTable = pgTable('contact_forms', {
  id: uuid('id').defaultRandom().primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  interest: text('interest').notNull(),
  message: text('message').notNull(),
  createdAt: text('created_at').notNull().default(new Date().toISOString()),
});

// Drizzle-generated types
export type Vehicle = typeof vehiclesTable.$inferSelect;
export type InsertVehicle = typeof vehiclesTable.$inferInsert;
export type ContactForm = typeof contactFormsTable.$inferSelect;
export type InsertContactForm = typeof contactFormsTable.$inferInsert;

// Drizzle-Zod schemas for validation
export const vehicleInsertSchema = createInsertSchema(vehiclesTable);
export const vehicleSelectSchema = createSelectSchema(vehiclesTable);
export const contactFormInsertSchema = createInsertSchema(contactFormsTable);
export const contactFormSelectSchema = createSelectSchema(contactFormsTable);

// Enhanced validation schemas with custom rules
export const contactFormSchema = contactFormInsertSchema.extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  interest: z.enum(["sales", "service", "parts", "general"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
}).omit({ id: true, createdAt: true });

// For backward compatibility with existing routes
export const insertVehicleSchema = vehicleInsertSchema.omit({ id: true });

// Golf Cart schema for inventory
export const golfCartSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.enum(["new", "used", "custom"]),
  imageUrl: z.string(),
  brand: z.string(),
  model: z.string(),
  year: z.number().optional(),
  featured: z.boolean().default(false),
});

export type GolfCart = z.infer<typeof golfCartSchema>;
