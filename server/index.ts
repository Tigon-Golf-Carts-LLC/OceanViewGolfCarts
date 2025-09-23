import express, { type Request, Response, NextFunction } from "express";
import { createServer } from "http";
import routes from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { createDatabaseConnection, testDatabaseConnection, startHealthMonitoring } from "./db";
import { getStorage, initializeStorage } from "./storage";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files from attached_assets directory
app.use('/attached_assets', express.static('attached_assets'));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Database initialization with production resilience
  let useDatabaseStorage = false;
  const isProduction = process.env.NODE_ENV === "production";
  
  try {
    log("Initializing database connection...");
    
    // Create database connection
    await createDatabaseConnection();
    
    // Test the connection
    await testDatabaseConnection();
    
    useDatabaseStorage = true;
    log("Database connection successful");
    
    // Start health monitoring for production environments
    startHealthMonitoring();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown database error";
    log(`Database initialization failed: ${errorMessage}`);
    
    if (isProduction) {
      // In production, log the error but don't crash immediately
      // Give the application a chance to start with fallback storage
      log("WARNING: Database connection failed in production. Application will continue with limited functionality.");
      log("Please check your DATABASE_URL environment variable and database connectivity.");
      
      // Set up a periodic retry mechanism for database reconnection
      const retryInterval = 30000; // 30 seconds
      log(`Setting up database reconnection attempts every ${retryInterval/1000} seconds...`);
      
      let reconnectionInterval: NodeJS.Timeout | null = null;
      
      const reconnectAttempt = async () => {
        try {
          log("Attempting to reconnect to database...");
          await createDatabaseConnection();
          await testDatabaseConnection();
          log("Database reconnection successful! Switching back to database storage...");
          
          // Switch back to database storage
          useDatabaseStorage = true;
          initializeStorage(true);
          
          // Start health monitoring
          startHealthMonitoring();
          
          // Initialize database with sample data if needed
          try {
            await getStorage().initializeDatabase();
            log("Database storage reinitialized successfully");
          } catch (error) {
            log(`Database sample data reinitialization failed: ${error}`);
          }
          
          // Clear the reconnection interval since we're now connected
          if (reconnectionInterval) {
            clearInterval(reconnectionInterval);
            reconnectionInterval = null;
            log("Database reconnection monitoring stopped - connection restored");
          }
        } catch (reconnectError) {
          log(`Database reconnection failed: ${reconnectError instanceof Error ? reconnectError.message : "Unknown error"}`);
        }
      };
      
      // Start periodic reconnection attempts
      reconnectionInterval = setInterval(reconnectAttempt, retryInterval);
    } else {
      log("Continuing with fallback storage in development mode");
    }
  }
  
  // Initialize storage based on database availability
  initializeStorage(useDatabaseStorage);
  
  if (isProduction && !useDatabaseStorage) {
    log("PRODUCTION WARNING: Running without database connection. Some features may be limited.");
  }
  
  // Initialize database with sample data if using database storage
  if (useDatabaseStorage) {
    try {
      await getStorage().initializeDatabase();
      log("Database initialization completed successfully");
    } catch (error) {
      log(`Database sample data initialization failed: ${error}`);
    }
  }

  app.use(routes);
  const server = createServer(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
