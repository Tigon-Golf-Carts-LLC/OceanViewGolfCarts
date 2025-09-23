import type { Vehicle, InsertVehicle, ContactForm, InsertContactForm } from "@shared/schema";
import { vehiclesTable, contactFormsTable } from "@shared/schema";
import { getDatabaseConnection } from "./db";
import { eq, ilike } from "drizzle-orm";
import { vehicleData } from "./data/vehicles";

export interface IStorage {
  // Vehicle operations
  getVehicles(): Promise<Vehicle[]>;
  getVehicleById(id: string): Promise<Vehicle | null>;
  getVehiclesByBrand(brand: string): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  updateVehicle(id: string, updates: Partial<InsertVehicle>): Promise<Vehicle | null>;
  deleteVehicle(id: string): Promise<boolean>;
  
  // Contact form operations
  submitContactForm(form: { firstName: string; lastName: string; email: string; phone: string; interest: string; message: string; }): Promise<boolean>;
  
  // Database setup operations
  initializeDatabase(): Promise<void>;
}

class DatabaseStorage implements IStorage {
  private get db() {
    return getDatabaseConnection();
  }

  async initializeDatabase(): Promise<void> {
    try {
      console.log("Initializing database with sample data...");
      
      // Check if we already have vehicles data
      const existingVehicles = await this.db.select().from(vehiclesTable).limit(1);
      
      if (existingVehicles.length === 0) {
        // Insert sample vehicle data
        console.log("Inserting sample vehicle data...");
        for (const vehicle of vehicleData) {
          await this.db.insert(vehiclesTable).values({
            name: vehicle.name,
            brand: vehicle.brand,
            category: vehicle.category,
            price: vehicle.price,
            description: vehicle.description,
            images: vehicle.images,
            specifications: vehicle.specifications,
            features: vehicle.features,
            inStock: vehicle.inStock,
            isNew: vehicle.isNew,
          });
        }
        console.log(`Inserted ${vehicleData.length} sample vehicles`);
      } else {
        console.log("Database already contains vehicle data");
      }
    } catch (error) {
      console.error("Error initializing database:", error);
      throw error;
    }
  }

  async getVehicles(): Promise<Vehicle[]> {
    try {
      return await this.db.select().from(vehiclesTable);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
      throw new Error("Failed to fetch vehicles from database");
    }
  }

  async getVehicleById(id: string): Promise<Vehicle | null> {
    try {
      const vehicles = await this.db
        .select()
        .from(vehiclesTable)
        .where(eq(vehiclesTable.id, id))
        .limit(1);
      
      return vehicles.length > 0 ? vehicles[0] : null;
    } catch (error) {
      console.error(`Error fetching vehicle ${id}:`, error);
      throw new Error("Failed to fetch vehicle from database");
    }
  }

  async getVehiclesByBrand(brand: string): Promise<Vehicle[]> {
    try {
      return await this.db
        .select()
        .from(vehiclesTable)
        .where(ilike(vehiclesTable.brand, `%${brand}%`));
    } catch (error) {
      console.error(`Error fetching vehicles for brand ${brand}:`, error);
      throw new Error("Failed to fetch vehicles by brand from database");
    }
  }

  async createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    try {
      const newVehicles = await this.db
        .insert(vehiclesTable)
        .values(vehicle)
        .returning();
      
      if (newVehicles.length === 0) {
        throw new Error("Failed to create vehicle");
      }
      
      return newVehicles[0];
    } catch (error) {
      console.error("Error creating vehicle:", error);
      throw new Error("Failed to create vehicle in database");
    }
  }

  async updateVehicle(id: string, updates: Partial<InsertVehicle>): Promise<Vehicle | null> {
    try {
      const updatedVehicles = await this.db
        .update(vehiclesTable)
        .set(updates)
        .where(eq(vehiclesTable.id, id))
        .returning();
      
      return updatedVehicles.length > 0 ? updatedVehicles[0] : null;
    } catch (error) {
      console.error(`Error updating vehicle ${id}:`, error);
      throw new Error("Failed to update vehicle in database");
    }
  }

  async deleteVehicle(id: string): Promise<boolean> {
    try {
      const deletedVehicles = await this.db
        .delete(vehiclesTable)
        .where(eq(vehiclesTable.id, id))
        .returning();
      
      return deletedVehicles.length > 0;
    } catch (error) {
      console.error(`Error deleting vehicle ${id}:`, error);
      throw new Error("Failed to delete vehicle from database");
    }
  }

  async submitContactForm(form: { firstName: string; lastName: string; email: string; phone: string; interest: string; message: string; }): Promise<boolean> {
    try {
      // Create the contact form data without id and createdAt (they're auto-generated)
      const contactData: InsertContactForm = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        interest: form.interest,
        message: form.message,
      };

      const insertedForms = await this.db
        .insert(contactFormsTable)
        .values(contactData)
        .returning();
      
      console.log("Contact form submitted to database:", insertedForms[0]);
      return insertedForms.length > 0;
    } catch (error) {
      console.error("Error submitting contact form:", error);
      throw new Error("Failed to submit contact form to database");
    }
  }
}

// Fallback MemStorage for development/testing without database
class MemStorage implements IStorage {
  private vehicles: Vehicle[] = vehicleData as Vehicle[];

  async initializeDatabase(): Promise<void> {
    console.log("Using in-memory storage - no database initialization needed");
  }

  async getVehicles(): Promise<Vehicle[]> {
    return this.vehicles;
  }

  async getVehicleById(id: string): Promise<Vehicle | null> {
    return this.vehicles.find(v => v.id === id) || null;
  }

  async getVehiclesByBrand(brand: string): Promise<Vehicle[]> {
    return this.vehicles.filter(v => v.brand.toLowerCase() === brand.toLowerCase());
  }

  async createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    const newVehicle: Vehicle = {
      ...vehicle,
      id: `vehicle-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      images: vehicle.images || [],
      features: vehicle.features || [],
      inStock: vehicle.inStock ?? true,
      isNew: vehicle.isNew ?? true,
    };
    this.vehicles.push(newVehicle);
    return newVehicle;
  }

  async updateVehicle(id: string, updates: Partial<InsertVehicle>): Promise<Vehicle | null> {
    const index = this.vehicles.findIndex(v => v.id === id);
    if (index === -1) return null;

    this.vehicles[index] = { ...this.vehicles[index], ...updates };
    return this.vehicles[index];
  }

  async deleteVehicle(id: string): Promise<boolean> {
    const index = this.vehicles.findIndex(v => v.id === id);
    if (index === -1) return false;

    this.vehicles.splice(index, 1);
    return true;
  }

  async submitContactForm(form: { firstName: string; lastName: string; email: string; phone: string; interest: string; message: string; }): Promise<boolean> {
    console.log("Contact form submitted (memory storage):", form);
    return true;
  }
}

// Storage instance - will be set based on database connection success
let storage: IStorage = new MemStorage();

// Function to initialize the correct storage based on database availability
export function initializeStorage(useDatabaseStorage: boolean): void {
  if (useDatabaseStorage) {
    storage = new DatabaseStorage();
    console.log("Using database storage");
  } else {
    storage = new MemStorage();
    console.log("Using memory storage as fallback");
  }
}

// Export storage getter to ensure we always get the current storage instance
export function getStorage(): IStorage {
  return storage;
}

export default getStorage;