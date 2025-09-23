import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "@shared/schema";

let db: ReturnType<typeof drizzle> | null = null;

// Retry configuration
const RETRY_CONFIG = {
  maxRetries: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
};

// Sleep utility for retry delays
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function createDatabaseConnection() {
  for (let attempt = 1; attempt <= RETRY_CONFIG.maxRetries; attempt++) {
    try {
      // Check if DATABASE_URL exists
      if (!process.env.DATABASE_URL) {
        throw new Error(
          "DATABASE_URL environment variable is required. Please ensure the database is provisioned and the environment variable is set."
        );
      }

      // Validate DATABASE_URL format and check if it's a Neon URL
      let databaseUrl: URL;
      try {
        databaseUrl = new URL(process.env.DATABASE_URL);
      } catch (error) {
        throw new Error(
          "DATABASE_URL is not a valid URL. Please check the database connection string."
        );
      }

      // Log database connection info (without exposing credentials)
      console.log(`Connecting to database host: ${databaseUrl.hostname}`);
      
      // Check if this is a Neon database URL
      const isNeonDatabase = databaseUrl.hostname.includes('neon.tech') || 
                           databaseUrl.hostname.includes('neondb.io') ||
                           databaseUrl.hostname.includes('amazonaws.com');
      
      if (isNeonDatabase) {
        console.log("Detected Neon/cloud database, configuring for serverless connection");
      }

      // Create database connection with TLS configuration
      // For Neon databases, we need to handle TLS certificate issues
      const isProduction = process.env.NODE_ENV === "production";
      
      // Configure TLS settings for Neon connection
      if (!isProduction) {
        // In development, allow self-signed certificates for local testing
        // This is safe for development but should never be used in production
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
      }
      
      const sql = neon(process.env.DATABASE_URL);
      db = drizzle(sql, { schema });
      
      // Reset TLS setting after connection creation
      if (!isProduction) {
        delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
      }

      console.log(`Database connection established successfully (attempt ${attempt})`);
      return db;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error(`Failed to connect to database (attempt ${attempt}/${RETRY_CONFIG.maxRetries}):`, errorMessage);
      
      // Don't retry for configuration errors
      if (errorMessage.includes("DATABASE_URL") || errorMessage.includes("not a valid URL")) {
        throw error;
      }
      
      // If this is the last attempt, throw the error
      if (attempt === RETRY_CONFIG.maxRetries) {
        const productionError = process.env.NODE_ENV === "production" 
          ? "Database connection failed after multiple attempts. Please check your database configuration and network connectivity."
          : errorMessage;
        throw new Error(productionError);
      }
      
      // Calculate exponential backoff delay
      const delay = Math.min(
        RETRY_CONFIG.baseDelay * Math.pow(2, attempt - 1),
        RETRY_CONFIG.maxDelay
      );
      
      console.log(`Retrying database connection in ${delay}ms...`);
      await sleep(delay);
    }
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
  for (let attempt = 1; attempt <= RETRY_CONFIG.maxRetries; attempt++) {
    try {
      const connection = getDatabaseConnection();
      // Simple query to test connection with timeout
      await connection.execute("SELECT 1 as test");
      console.log(`Database connection test successful (attempt ${attempt})`);
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error(`Database connection test failed (attempt ${attempt}/${RETRY_CONFIG.maxRetries}):`, errorMessage);
      
      // If this is the last attempt, throw the error
      if (attempt === RETRY_CONFIG.maxRetries) {
        const productionError = process.env.NODE_ENV === "production" 
          ? "Database connection test failed after multiple attempts. Database may be unavailable or misconfigured."
          : `Database connection test failed: ${errorMessage}`;
        throw new Error(productionError);
      }
      
      // Calculate exponential backoff delay
      const delay = Math.min(
        RETRY_CONFIG.baseDelay * Math.pow(2, attempt - 1),
        RETRY_CONFIG.maxDelay
      );
      
      console.log(`Retrying database connection test in ${delay}ms...`);
      await sleep(delay);
    }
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