import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "@shared/schema";

let db: ReturnType<typeof drizzle> | null = null;

export function createDatabaseConnection() {
  try {
    // Check if DATABASE_URL exists
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL environment variable is required. Please ensure the database is provisioned and the environment variable is set."
      );
    }

    // Validate DATABASE_URL format
    try {
      new URL(process.env.DATABASE_URL);
    } catch (error) {
      throw new Error(
        "DATABASE_URL is not a valid URL. Please check the database connection string."
      );
    }

    // Create database connection
    const sql = neon(process.env.DATABASE_URL);
    db = drizzle(sql, { schema });

    console.log("Database connection established successfully");
    return db;
  } catch (error) {
    console.error("Failed to connect to database:", error);
    throw error;
  }
}

export function getDatabaseConnection() {
  if (!db) {
    throw new Error(
      "Database connection not initialized. Call createDatabaseConnection() first."
    );
  }
  return db;
}

export async function testDatabaseConnection() {
  try {
    const connection = getDatabaseConnection();
    // Simple query to test connection
    await connection.execute("SELECT 1 as test");
    console.log("Database connection test successful");
    return true;
  } catch (error) {
    console.error("Database connection test failed:", error);
    throw new Error(`Database connection test failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Graceful shutdown
export async function closeDatabaseConnection() {
  if (db) {
    try {
      // Neon serverless connections don't need explicit closing
      // but we can set it to null for cleanup
      db = null;
      console.log("Database connection closed");
    } catch (error) {
      console.error("Error closing database connection:", error);
    }
  }
}

// Export the database instance for direct use
export { db };