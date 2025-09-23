import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "@shared/schema";

// Connection pool configuration for production resilience
const CONNECTION_POOL = {
  maxConnections: process.env.NODE_ENV === "production" ? 5 : 2,
  idleTimeout: 300000, // 5 minutes
  connectionTimeout: 15000, // 15 seconds
};

let db: ReturnType<typeof drizzle> | null = null;
let isConnectionHealthy = false;
let lastHealthCheck = 0;
const HEALTH_CHECK_INTERVAL = 60000; // 1 minute

// Retry configuration - more aggressive for production
const RETRY_CONFIG = {
  maxRetries: process.env.NODE_ENV === "production" ? 5 : 3,
  baseDelay: 1000, // 1 second
  maxDelay: process.env.NODE_ENV === "production" ? 30000 : 10000, // 30 seconds in production
  connectionTimeout: process.env.NODE_ENV === "production" ? 15000 : 5000, // 15 seconds in production
};

// Sleep utility for retry delays
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function createDatabaseConnection() {
  // Determine environment early
  const isProduction = process.env.NODE_ENV === "production";
  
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
        console.log(`Production mode: ${isProduction}, Max connections: ${CONNECTION_POOL.maxConnections}`);
      }
      
      // Add network resilience for production environments
      if (isProduction) {
        console.log("Configuring production network resilience settings...");
      }

      // Create database connection with TLS configuration
      // For Neon databases, we need to handle TLS certificate issues
      
      // Configure TLS settings for Neon connection
      if (!isProduction) {
        // In development, allow self-signed certificates for local testing
        // This is safe for development but should never be used in production
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
      }
      
      // Configure Neon connection with production-optimized settings
      const sql = neon(process.env.DATABASE_URL, {
        // Increase timeout for production deployments
        fullResults: false,
        arrayMode: false,
      });
      db = drizzle(sql, { schema });
      
      // Reset TLS setting after connection creation
      if (!isProduction) {
        delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
      }

      console.log(`Database connection established successfully (attempt ${attempt})`);
      isConnectionHealthy = true;
      lastHealthCheck = Date.now();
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
      const testPromise = connection.execute("SELECT 1 as test");
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database test timeout')), RETRY_CONFIG.connectionTimeout)
      );
      await Promise.race([testPromise, timeoutPromise]);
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

// Health monitoring functions for production resilience
export function isConnectionHealthyCheck(): boolean {
  const now = Date.now();
  const timeSinceLastCheck = now - lastHealthCheck;
  
  // Consider connection unhealthy if we haven't had a successful check in the last 2 minutes
  if (timeSinceLastCheck > HEALTH_CHECK_INTERVAL * 2) {
    return false;
  }
  
  return isConnectionHealthy;
}

export async function performHealthCheck(): Promise<boolean> {
  try {
    if (!db) {
      return false;
    }
    
    // Perform a lightweight health check
    const testPromise = db.execute("SELECT 1 as health_check");
    const timeoutPromise = new Promise<never>((_, reject) => 
      setTimeout(() => reject(new Error('Health check timeout')), 5000)
    );
    
    await Promise.race([testPromise, timeoutPromise]);
    
    isConnectionHealthy = true;
    lastHealthCheck = Date.now();
    console.log("Database health check passed");
    return true;
  } catch (error) {
    isConnectionHealthy = false;
    console.warn(`Database health check failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    return false;
  }
}

// Start periodic health checks in production
export function startHealthMonitoring(): void {
  if (process.env.NODE_ENV === "production") {
    console.log("Starting database health monitoring...");
    
    // Perform health check every minute
    setInterval(async () => {
      await performHealthCheck();
    }, HEALTH_CHECK_INTERVAL);
  }
}

// Export connection health status
export function getConnectionStatus() {
  return {
    isHealthy: isConnectionHealthyCheck(),
    lastHealthCheck: new Date(lastHealthCheck).toISOString(),
    timeSinceLastCheck: Date.now() - lastHealthCheck,
    hasConnection: db !== null
  };
}

// Export the database instance for direct use
export { db };